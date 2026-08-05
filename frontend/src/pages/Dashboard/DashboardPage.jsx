import {
    useContext
}

    from 'react';

import {
    Link
}

    from 'react-router-dom';
import AppHeader from '../../components/AppHeader/AppHeader';
import MeetingJoinCard from '../../components/MeetingJoinCard/MeetingJoinCard';

import {
    AuthContext
}

    from '../../Contexts/Authcontext';
import withAuth from '../../utils/withAuth';
import './DashboardPage.css';

function DashboardPage() {
    const {
        addToUserHistory
    }

        = useContext(AuthContext);

    return <div className="page-shell dashboard"><AppHeader authenticated /><main className="content-width dashboard__content"><section className="dashboard__welcome"><div><p className="eyebrow">Your workspace</p><h1>Good to see you.</h1><p>Create a meaningful connection,
        one meeting at a time.</p></div><Link to="/history" className="button button-secondary">View history</Link></section><MeetingJoinCard onJoin={
            addToUserHistory
        }

        /><section className="dashboard__overview"><article><span>01</span><h2>Fast to start</h2><p>Enter a code and join from any modern browser.</p></article><article><span>02</span><h2>Made to focus</h2><p>Comfortable controls and a distraction-free meeting room.</p></article><article><span>03</span><h2>Stay connected</h2><p>Keep a record of the meetings that matter.</p></article></section></main></div>;
}

export default withAuth(DashboardPage);