import {
  useContext,
  useState
}

  from 'react';

import {
  AuthContext
}

  from '../../Contexts/Authcontext';
import Brand from '../../components/Brand/Brand';
import './AuthPage.css';

export default function AuthPage() {
  const {
    handleLogin,
    handleRegister
  }

    = useContext(AuthContext);
  const [mode,
    setMode] = useState('login');

  const [form,
    setForm] = useState({
      name: '', username: '', password: ''
    });
  const [error,
    setError] = useState('');
  const [notice,
    setNotice] = useState('');
  const [loading,
    setLoading] = useState(false);

  const update = ({
    target

  }) => setForm(current => ({
    ...current, [target.name]: target.value
  }));

  const submit = async event => {
    event.preventDefault();
    setError('');
    setNotice('');

    if (!form.username.trim() || !form.password.trim() || (mode === 'register' && !form.name.trim())) {
      setError('Please complete all required fields.');
      return;
    }

    setLoading(true);

    try {
      if (mode === 'login') await handleLogin(form.username, form.password);

      else {
        setNotice(await handleRegister(form.name, form.username, form.password));
        setMode('login');

        setForm({
          name: '', username: '', password: ''
        });
      }
    }

    catch (err) {
      setError(err.response?.data?.message || 'Unable to continue. Please try again.');
    }

    finally {
      setLoading(false);
    }
  }

    ;

  return <main className="auth-page"><section className="auth-page__intro"><Brand /><div><p className="eyebrow">ConnectSphere workspace</p><h1>Meet with clarity.</h1><p>High-quality conversations,
    shared in one beautiful workspace.</p></div><div className="auth-orb" /></section><section className="auth-page__form-wrap"><form className="auth-form" onSubmit={
      submit
    }

    ><p className="eyebrow">Welcome</p><h2> {
      mode === 'login' ? 'Sign in to your workspace' : 'Create your workspace'
    }

      </h2><p className="auth-form__sub"> {
        mode === 'login' ? 'Enter your credentials to continue.' : 'Start your team’s next conversation.'
      }

      </p> {
        mode === 'register' && <div className="form-field"><label htmlFor="name">Full name</label><input id="name" name="name" value={
          form.name
        }

          onChange={
            update
          }

          autoComplete="name" /></div>
      }

      <div className="form-field"><label htmlFor="username">Username</label><input id="username" name="username" value={
        form.username
      }

        onChange={
          update
        }

        autoComplete="username" /></div><div className="form-field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" value={
          form.password
        }

          onChange={
            update
          }

          autoComplete={
            mode === 'login' ? 'current-password' : 'new-password'
          }

        /></div> {
        error && <p className="error-text"> {
          error
        }

        </p>
      }

      {
        notice && <p className="auth-form__notice"> {
          notice
        }

        </p>
      }

      <button className="button button-primary auth-form__submit" disabled={
        loading
      }

      > {
          loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'
        }

      </button><p className="auth-form__switch"> {
        mode === 'login' ? 'New to ConnectSphere?' : 'Already have an account?'
      }

        <button type="button" onClick={
          () => {
            setMode(mode === 'login' ? 'register' : 'login');
            setError('');
          }
        }

        > {
            mode === 'login' ? 'Create an account' : 'Sign in'
          }

        </button></p></form></section></main>;
}