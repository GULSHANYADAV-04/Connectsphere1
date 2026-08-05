import {
  memo,
  useEffect,
  useRef
}

from 'react';
import MicOffOutlinedIcon from '@mui/icons-material/MicOffOutlined';
import VideocamOffOutlinedIcon from '@mui/icons-material/VideocamOffOutlined';
import './VideoGrid.css';

const VideoTile=memo(function VideoTile({
    stream, label, local, featured, videoRef, presenting=false, cameraOff=false

  }) {
  const internalRef=useRef(null); const targetRef=videoRef || internalRef;

  useEffect(()=> {
      if (stream && targetRef.current && targetRef.current.srcObject !==stream) targetRef.current.srcObject=stream;
    }

    , [stream, targetRef]);

  return <article className= {
    `video-tile $ {
      featured ? 'video-tile--featured' : ''
    }

    $ {
      cameraOff ? 'video-tile--camera-off' : ''
    }

    `
  }

  ><video ref= {
    targetRef
  }

  autoPlay muted= {
    local
  }

  playsInline className= {
    local && !presenting ? 'video-tile__mirror' : ''
  }

  /> {
    cameraOff && <div className="video-tile__placeholder" ><span> {
      label.charAt(0).toUpperCase()
    }

    </span><p><VideocamOffOutlinedIcon /> Camera off</p></div>
  }

    {
    presenting && <span className="video-tile__presenting" > {
      label
    }

    is presenting</span>
  }

  <div className="video-tile__name" > {
    label
  }

    {
    local && !presenting && '(You)'
  }

  </div> {
    !local && !presenting && <MicOffOutlinedIcon className="video-tile__status" />
  }

  </article>;
});

export default function VideoGrid({
  localVideoRef, remoteVideos, screenSharing, videoEnabled

}) {
  const remotePresenter=remoteVideos.find(video=> video.isPresenting);
  const isPresenting=screenSharing || remotePresenter;

  if (isPresenting) {
    const sidebarVideos=remoteVideos.filter(video=> !video.isPresenting);

    return <section className="screen-share-layout"><div className="screen-share-layout__stage"> {
      screenSharing ? <VideoTile videoRef= {
        localVideoRef
      }

      label="You" local featured presenting /> : <VideoTile stream= {
        remotePresenter.stream
      }

      label="Participant" featured presenting />
    }

    </div><aside className="screen-share-layout__sidebar"><p>Participants <span> {
      remoteVideos.length+1
    }

    </span></p><div> {
      !screenSharing && <VideoTile videoRef= {
        localVideoRef
      }

      label="You" local cameraOff= {
        !videoEnabled
      }

      />
    }

      {
      sidebarVideos.map((video, index)=> <VideoTile key= {
          video.socketId
        }

        stream= {
          video.stream
        }

        label= {
          `Participant $ {
            index + 1
          }

          `
        }

        cameraOff= {
          video.videoEnabled===false
        }

        />)
    }

    </div></aside></section>;
  }

  return <section className="video-grid"><VideoTile videoRef= {
    localVideoRef
  }

  label="You" local featured= {
    !remoteVideos.length
  }

  cameraOff= {
    !videoEnabled
  }

  /> {
    remoteVideos.map((video, index)=> <VideoTile key= {
        video.socketId
      }

      stream= {
        video.stream
      }

      label= {
        `Participant $ {
          index + 1
        }

        `
      }

      cameraOff= {
        video.videoEnabled===false
      }

      />)
  }

  </section>;
}