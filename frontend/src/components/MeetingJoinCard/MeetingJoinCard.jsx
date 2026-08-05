import {
    useState
}

from 'react';

import {
    useNavigate
}

from 'react-router-dom';
import './MeetingJoinCard.css';

export default function MeetingJoinCard({
    onJoin

}) {
    const [code,
    setCode]=useState('');
    const navigate=useNavigate();

    const join=async ()=> {
        const meetingCode=code.trim();
        if ( !meetingCode) return;
        await onJoin(meetingCode);

        navigate(`/$ {
                meetingCode
            }

            `);
    }

    ;

    return <section className="join-card"><div><p className="eyebrow">New meeting</p><h2>Ready when you are.</h2><p>Enter a meeting code to join your next conversation.</p></div><div className="join-card__form"><div className="form-field"><label htmlFor="meeting-code">Meeting code</label><input id="meeting-code" value= {
        code
    }

    onChange= {
        event=>setCode(event.target.value)
    }

    onKeyDown= {
        event=>event.key==='Enter' && join()
    }

    placeholder="e.g. blue-sky-42" /></div><button className="button button-primary" onClick= {
        join
    }

    >Join meeting</button></div></section>;
}