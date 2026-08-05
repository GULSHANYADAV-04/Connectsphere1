import {
    Link
}

from 'react-router-dom';
import './Brand.css';

export default function Brand() {
    return <Link className="brand" to="/"><span className="brand-mark">C</span><span>ConnectSphere</span></Link>;
}