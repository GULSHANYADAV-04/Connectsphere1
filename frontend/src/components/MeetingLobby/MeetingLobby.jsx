import {
    useState
}

from 'react';
import VideocamOutlinedIcon from '@mui/icons-material/VideocamOutlined';
import './MeetingLobby.css';

export default function MeetingLobby({
    localVideoRef, onJoin

}) {
    const [name,
    setName]=useState('');

    return <main className="lobby"><section className="lobby__card"><div><p className="eyebrow">Meeting lobby</p><h1>Ready to join?</h1><p>Check your camera and enter the name people will see.</p></div><div className="lobby__preview"><video ref= {
        localVideoRef
    }

    autoPlay muted playsInline /><span><VideocamOutlinedIcon />Camera preview</span></div><div className="form-field"><label htmlFor="display-name">Your name</label><input id="display-name" value= {
        name
    }

    onChange= {
        event=>setName(event.target.value)
    }

    placeholder="Enter your name" onKeyDown= {
        event=>event.key==='Enter' && onJoin()
    }

    /></div><button className="button button-primary lobby__join" onClick= {
        onJoin
    }

    >Join meeting</button></section></main>;
}