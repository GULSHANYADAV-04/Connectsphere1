import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import VideocamIcon from '@mui/icons-material/Videocam';
import VideocamOffIcon from '@mui/icons-material/VideocamOff';
import ScreenShareOutlinedIcon from '@mui/icons-material/ScreenShareOutlined';
import StopScreenShareOutlinedIcon from '@mui/icons-material/StopScreenShareOutlined';
import ChatOutlinedIcon from '@mui/icons-material/ChatOutlined';
import CallEndIcon from '@mui/icons-material/CallEnd';
import './MeetingToolbar.css';

function Control({
    label, onClick, active=false, children, badge

}) {
    return <button className= {
        `meeting-control $ {
            active ? 'meeting-control--active': ''
        }

        `
    }

    aria-label= {
        label
    }

    title= {
        label
    }

    onClick= {
        onClick
    }

    > {
        children
    }

        {
        badge>0 && <b> {
            badge>99 ? '99+': badge
        }

        </b>
    }

    <span> {
        label
    }

    </span></button>;
}

export default function MeetingToolbar({
    room, onChat

}) {
    return <nav className="meeting-toolbar" aria-label="Meeting controls"><Control label= {
        room.videoEnabled ? 'Camera on': 'Camera off'
    }

    onClick= {
        room.toggleVideo
    }

    > {
        room.videoEnabled ? <VideocamIcon />: <VideocamOffIcon />
    }

    </Control><Control label= {
        room.audioEnabled ? 'Microphone on': 'Microphone off'
    }

    onClick= {
        room.toggleAudio
    }

    > {
        room.audioEnabled ? <MicIcon />: <MicOffIcon />
    }

    </Control> {
        room.screenAvailable && <Control label= {
            room.screenSharing ? 'Stop sharing': 'Share screen'
        }

        onClick= {
            room.toggleScreen
        }

        active= {
            room.screenSharing
        }

        > {
            room.screenSharing ? <StopScreenShareOutlinedIcon />: <ScreenShareOutlinedIcon />
        }

        </Control>
    }

    <Control label="Chat" onClick= {
        onChat
    }

    badge= {
        room.unread
    }

    ><ChatOutlinedIcon /></Control><Control label="Leave call" onClick= {
        room.leave
    }

    active><CallEndIcon /></Control></nav>;
}