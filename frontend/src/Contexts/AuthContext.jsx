import {
  createContext,
  useMemo,
  useState
}

  from 'react';

import {
  useNavigate
}

  from 'react-router-dom';

import {
  addMeetingToHistory,
  getMeetingHistory,
  loginUser,
  registerUser
}

  from '../services/authService';

export const AuthContext = createContext({});

export function AuthProvider({
  children

}) {
  const navigate = useNavigate();

  const [userData,
    setUserData] = useState({});

  const value = useMemo(() => ({

    userData, setUserData, addToUserHistory: addMeetingToHistory, getHistoryOfUser: getMeetingHistory,
    handleRegister: registerUser,
    handleLogin: async (username, password) => {
      await loginUser(username, password); navigate('/home');
    }

    ,
  }), [userData, navigate]);

  return <AuthContext.Provider value={
    value
  }

  > {
      children
    }

  </AuthContext.Provider>;
}