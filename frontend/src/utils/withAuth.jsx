import {
    useEffect
}

from 'react';

import {
    useNavigate
}

from 'react-router-dom';

export default function withAuth(WrappedComponent) {
    return function AuthenticatedComponent(props) {
        const navigate=useNavigate();
        const authenticated=Boolean(localStorage.getItem('token'));

        useEffect(()=> {
                if ( !authenticated) navigate('/auth', {
                    replace:true
                });
        }

        , [authenticated, navigate]);

    return authenticated ? <WrappedComponent {
        ...props
    }

    /> : null;
}

;
}