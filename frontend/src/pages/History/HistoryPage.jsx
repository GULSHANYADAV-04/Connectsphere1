import {
    useContext,
    useEffect,
    useState
}

    from 'react';

import {
    Link
}

    from 'react-router-dom';
import AppHeader from '../../components/AppHeader/AppHeader';

import {
    AuthContext
}

    from '../../Contexts/AuthContext';

import {
    formatDate
}

    from '../../utils/formatDate';
import withAuth from '../../utils/withAuth';
import './HistoryPage.css';

function HistoryPage() {
    const {
        getHistoryOfUser
    }

        = useContext(AuthContext);
    const [meetings,
        setMeetings] = useState([]);
    const [error,
        setError] = useState('');

    useEffect(() => {
        getHistoryOfUser().then(setMeetings).catch(() => setError('Could not load your meeting history.'));
    }

        , [getHistoryOfUser]);

    return <div className="page-shell history"><AppHeader authenticated /><main className="content-width history__content"><p className="eyebrow">Your activity</p><h1>Meeting history</h1><p className="history__lede">A record of the rooms you have joined.</p> {
        error && <p className="error-text"> {
            error
        }

        </p>
    }

        <section className="history-list"> {
            meetings.length ? meetings.map((meeting, index) => <article key={
                `$ {
                    meeting.meetingCode
                }

                -$ {
                    index
                }

                `
            }

            ><div className="history-list__icon" > {
                String(index + 1).padStart(2, '0')
            }

                </div><div><h2> {
                    meeting.meetingCode
                }

                </h2><p>Joined on {
                    formatDate(meeting.date)
                }

                    </p></div><Link className="button button-secondary" to={
                        `/$ {
                    meeting.meetingCode
                }

                `
                    }

                    >Rejoin</Link></article>) : !error && <div className="empty-state">No meetings found yet.</div>
        }

        </section></main></div>;
}

export default withAuth(HistoryPage);