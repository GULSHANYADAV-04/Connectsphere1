import {
  Link,
  useNavigate
}

from 'react-router-dom';
import AppHeader from '../../components/AppHeader/AppHeader';
import './LandingPage.css';

const features=[['HD clarity',
'Crisp conversations with adaptive video quality.'],
['One workspace',
'Meet, share, and chat without losing context.'],
['Built for teams',
'Simple controls that make every meeting feel natural.']];

export default function LandingPage() {
  const navigate=useNavigate();

  return <div className="page-shell landing"><AppHeader /><main><section className="content-width landing__hero"><div className="landing__copy"><p className="eyebrow">Meet smarter,
  together</p><h1>Conversations that move work <em>forward.</em></h1><p className="landing__lede">A calm,
  secure space for the meetings that matter—whether your team is across the room or across the world.</p><div className="landing__actions"><Link className="button button-primary" to="/auth">Start for free</Link><button className="button button-secondary" onClick= {
    ()=>navigate('/qscd')
  }

  >Join as a guest</button></div><p className="landing__note">No downloads. Join in seconds.</p></div><div className="landing__visual" aria-hidden="true"><div className="meeting-window"><div className="meeting-window__bar"><span /><span /><span /></div><div className="meeting-window__stage"><div className="person person--one">A</div><div className="person person--two">M</div><div className="person person--three">J</div><div className="person person--four">R</div></div><div className="meeting-window__controls"><i /><i /><i /><i /></div></div></div></section><section className="content-width feature-grid"> {
    features.map(([title, text], index)=> <article className="feature-card" key= {
        title
      }

      ><span>0 {
        index + 1
      }

      </span><h2> {
        title
      }

      </h2><p> {
        text
      }

      </p></article>)
  }

  </section></main><footer className="content-width landing__footer">© 2026 ConnectSphere <span>Designed for better meetings</span></footer></div>;
}