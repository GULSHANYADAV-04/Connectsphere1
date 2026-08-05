import {
  Link,
  useNavigate
}

  from 'react-router-dom';
import Brand from '../Brand/Brand';
import './AppHeader.css';

export default function AppHeader({
  authenticated = false

}) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/auth');
  }

    ;

  return <header className="app-header"><div className="content-width app-header__inner"><Brand /><nav> {
    authenticated ? <><Link to="/history">Meeting history</Link><button className="button button-secondary" onClick={
      logout
    }

    >Sign out</button></> : <><Link to="/auth">Sign in</Link><Link className="button button-primary" to="/auth">Get started</Link></>
  }

  </nav></div></header>;
}