import { useCallback, useEffect, useRef, useState } from "react";
import io from "socket.io-client";

const SERVER_URL = "https://connectsphere-backend-k1ss.onrender.com";

const PEER_CONFIG = {
  iceServers: [
    {
      urls: "stun:stun.l.google.com:19302",
    },
  ],
};

function makeFallbackStream() {
  const canvas = Object.assign(document.createElement("canvas"), {
    width: 640,
    height: 480,
  });

  const video = Object.assign(canvas.captureStream().getVideoTracks()[0], {
    enabled: false,
  });

  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const destination = oscillator.connect(
    context.createMediaStreamDestination()
  );

  oscillator.start();

  return new MediaStream([
    video,
    Object.assign(destination.stream.getAudioTracks()[0], {
      enabled: false,
    }),
  ]);
}

export default function useMeetingRoom() {
  const localVideoRef = useRef(null);
  const socketRef = useRef(null);
  const socketIdRef = useRef(null);

  const peersRef = useRef({});
  const videosRef = useRef([]);
  const presentationRef = useRef({});

  const [videoEnabled, setVideoEnabled] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [screenSharing, setScreenSharing] = useState(false);
  const [screenAvailable, setScreenAvailable] = useState(false);
  const [remoteVideos, setRemoteVideos] = useState([]);
  const [messages, setMessages] = useState([]);
  const [unread, setUnread] = useState(0);

  const publishStream = useCallback((stream) => {
    window.localStream?.getTracks().forEach((track) => track.stop());

    window.localStream = stream;

    if (localVideoRef.current) {
      localVideoRef.current.srcObject = stream;
    }

    Object.entries(peersRef.current).forEach(([id, peer]) => {
      if (id === socketIdRef.current) return;

      peer.addStream(stream);

      peer
        .createOffer()
        .then((offer) => peer.setLocalDescription(offer))
        .then(() => {
          socketRef.current?.emit(
            "signal",
            id,
            JSON.stringify({
              sdp: peer.localDescription,
            })
          );
        })
        .catch(console.error);
    });
  }, []);

  const prepareMedia = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      setVideoEnabled(true);
      setAudioEnabled(true);

      publishStream(stream);
    } catch (err) {
      console.warn(err);

      const fallback = makeFallbackStream();
      publishStream(fallback);
    }

    setScreenAvailable(Boolean(navigator.mediaDevices?.getDisplayMedia));
  }, [publishStream]);

  const handleSignal = useCallback((fromId, payload) => {
    const signal = JSON.parse(payload);

    if (typeof signal.screenSharing === "boolean") {
      presentationRef.current[fromId] = signal.screenSharing;

      const next = videosRef.current.map((video) =>
        video.socketId === fromId
          ? {
            ...video,
            isPresenting: signal.screenSharing,
          }
          : video
      );

      videosRef.current = next;
      setRemoteVideos(next);
    }

    if (typeof signal.videoEnabled === "boolean") {
      const next = videosRef.current.map((video) =>
        video.socketId === fromId
          ? {
            ...video,
            videoEnabled: signal.videoEnabled,
          }
          : video
      );

      videosRef.current = next;
      setRemoteVideos(next);
    }

    const peer = peersRef.current[fromId];

    if (!peer || fromId === socketIdRef.current) return;

    if (signal.sdp) {
      peer
        .setRemoteDescription(new RTCSessionDescription(signal.sdp))
        .then(() => {
          if (signal.sdp.type === "offer") {
            return peer.createAnswer();
          }
        })
        .then((answer) => {
          if (answer) {
            return peer.setLocalDescription(answer);
          }
        })
        .then(() => {
          if (signal.sdp.type === "offer") {
            socketRef.current?.emit(
              "signal",
              fromId,
              JSON.stringify({
                sdp: peer.localDescription,
              })
            );
          }
        })
        .catch(console.error);
    }

    if (signal.ice) {
      peer.addIceCandidate(new RTCIceCandidate(signal.ice)).catch(console.error);
    }
  }, []);

  const createPeer = useCallback((id) => {
    if (peersRef.current[id]) return;

    const peer = new RTCPeerConnection(PEER_CONFIG);

    peersRef.current[id] = peer;

    peer.onicecandidate = (event) => {
      if (event.candidate) {
        socketRef.current?.emit(
          "signal",
          id,
          JSON.stringify({
            ice: event.candidate,
          })
        );
      }
    };

    peer.onaddstream = (event) => {
      const existing = videosRef.current.find(
        (video) => video.socketId === id
      );

      const next = existing
        ? videosRef.current.map((video) =>
          video.socketId === id
            ? {
              ...video,
              stream: event.stream,
            }
            : video
        )
        : [
          ...videosRef.current,
          {
            socketId: id,
            stream: event.stream,
            isPresenting: Boolean(presentationRef.current[id]),
            videoEnabled: true,
          },
        ];

      videosRef.current = next;
      setRemoteVideos(next);
    };

    peer.addStream(window.localStream || makeFallbackStream());
  }, []);

  const connect = useCallback(async () => {
    await prepareMedia();

    const socket = io(SERVER_URL, {
      transports: ["websocket", "polling"],
    });

    socketRef.current = socket;

    socket.on("signal", handleSignal);

    socket.on("connect", () => {
      socketIdRef.current = socket.id;

      socket.emit("join-call", window.location.pathname);

      socket.on("chat-message", (data, sender, senderId) => {
        setMessages((prev) => [
          ...prev,
          {
            data,
            sender,
            senderId,
            time: Date.now(),
          },
        ]);

        if (senderId !== socketIdRef.current) {
          setUnread((prev) => prev + 1);
        }
      });

      socket.on("user-left", (id) => {
        delete peersRef.current[id];

        videosRef.current = videosRef.current.filter(
          (video) => video.socketId !== id
        );

        setRemoteVideos(videosRef.current);
      });

      socket.on("user-joined", (id, clients) => {
        clients.forEach(createPeer);

        if (id === socketIdRef.current) {
          Object.entries(peersRef.current).forEach(([peerId, peer]) => {
            if (peerId === socketIdRef.current) return;

            peer
              .createOffer()
              .then((offer) => peer.setLocalDescription(offer))
              .then(() => {
                socket.emit(
                  "signal",
                  peerId,
                  JSON.stringify({
                    sdp: peer.localDescription,
                  })
                );
              })
              .catch(console.error);
          });
        }
      });
    });
  }, [createPeer, handleSignal, prepareMedia]);

  const announceVideoState = useCallback((enabled) => {
    Object.keys(peersRef.current).forEach((id) => {
      socketRef.current?.emit(
        "signal",
        id,
        JSON.stringify({
          videoEnabled: enabled,
        })
      );
    });
  }, []);

  const toggleVideo = () => {
    const track = window.localStream?.getVideoTracks()[0];

    if (!track) return;

    track.enabled = !track.enabled;

    setVideoEnabled(track.enabled);

    announceVideoState(track.enabled);
  };

  const toggleAudio = () => {
    const track = window.localStream?.getAudioTracks()[0];

    if (!track) return;

    track.enabled = !track.enabled;

    setAudioEnabled(track.enabled);
  };

  const announceScreenSharing = useCallback((sharing) => {
    Object.keys(peersRef.current).forEach((id) => {
      socketRef.current?.emit(
        "signal",
        id,
        JSON.stringify({
          screenSharing: sharing,
        })
      );
    });
  }, []);

  const toggleScreen = async () => {
    if (!screenSharing) {
      try {
        const stream = await navigator.mediaDevices.getDisplayMedia({
          video: true,
          audio: true,
        });

        setScreenSharing(true);

        announceScreenSharing(true);

        publishStream(stream);

        stream.getVideoTracks()[0].onended = () => {
          setScreenSharing(false);
          announceScreenSharing(false);
          prepareMedia();
        };
      } catch { }
    } else {
      setScreenSharing(false);

      announceScreenSharing(false);

      await prepareMedia();
    }
  };

  const sendMessage = (text) => {
    if (!text.trim() || !socketRef.current) return;

    socketRef.current.emit("chat-message", text.trim(), "You");
  };

  const leave = () => {
    window.localStream?.getTracks().forEach((track) => track.stop());

    Object.values(peersRef.current).forEach((peer) => peer.close());

    socketRef.current?.disconnect();

    window.location.assign("/");
  };

  useEffect(() => {
    prepareMedia();

    return () => {
      window.localStream?.getTracks().forEach((track) => track.stop());
      socketRef.current?.disconnect();
    };
  }, [prepareMedia]);

  return {
    localVideoRef,
    remoteVideos,
    videoEnabled,
    audioEnabled,
    screenSharing,
    screenAvailable,
    messages,
    unread,
    connect,
    toggleVideo,
    toggleAudio,
    toggleScreen,
    sendMessage,
    clearUnread: () => setUnread(0),
    leave,
  };
}