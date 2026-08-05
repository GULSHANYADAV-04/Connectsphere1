import {
    useEffect,
    useState
}

    from 'react';

import {
    useParams
}

    from 'react-router-dom';
import ChatPanel from '../../components/ChatPanel/ChatPanel';
import MeetingLobby from '../../components/MeetingLobby/MeetingLobby';
import MeetingToolbar from '../../components/MeetingToolbar/MeetingToolbar';
import VideoGrid from '../../components/VideoGrid/VideoGrid';
import useMeetingRoom from '../../hooks/useMeetingRoom';
import './MeetingPage.css';

function MeetingTimer({
    active

}) {
    const [seconds,
        setSeconds] = useState(0);

    useEffect(() => {
        if (!active) return undefined; const timer = window.setInterval(() => setSeconds(value => value + 1), 1000); return () => window.clearInterval(timer);
    }

        , [active]);

    return <span> {
        `$ {
            String(Math.floor(seconds / 60)).padStart(2, '0')
        }

        :$ {
            String(seconds % 60).padStart(2, '0')
        }

        `
    }

    </span>;
}

export default function MeetingPage() {
    const {
        url
    }

        = useParams();
    const room = useMeetingRoom();
    const [joined,
        setJoined] = useState(false);
    const [chatOpen,
        setChatOpen] = useState(false);

    const toggleChat = () => {
        setChatOpen(open => !open);
        room.clearUnread();
    }

        ;

    if (!joined) return <MeetingLobby localVideoRef={
        room.localVideoRef
    }

        onJoin={
            () => {
                setJoined(true);
                room.connect();
            }
        }

    />;
    return <main className={
        `meeting-page $ {
            chatOpen ? 'meeting-page--chat-open': ''
        }

        `
    }

    ><header className="meeting-page__header"><div><strong>ConnectSphere</strong><span>Meeting · {
        url
    }

    </span></div><div className="meeting-page__meta"><span className="meeting-page__timer"><MeetingTimer active={
        joined
    }

    /></span><span className="meeting-page__live"><i />Live</span><span className="meeting-page__participants"> {
        room.remoteVideos.length + 1
    }

                    in call</span></div></header><VideoGrid localVideoRef={
                        room.localVideoRef
                    }

                        remoteVideos={
                            room.remoteVideos
                        }

                        screenSharing={
                            room.screenSharing
                        }

                        videoEnabled={
                            room.videoEnabled
                        }

        /><MeetingToolbar room={
            room
        }

            onChat={
                toggleChat
            }

        /><ChatPanel open={
            chatOpen
        }

            onClose={
                () => setChatOpen(false)
            }

            messages={
                room.messages
            }

            onSend={
                room.sendMessage
            }

        /></main>;
}