import '../styles/Bar.css'
import { Link, useLocation } from 'react-router-dom';

const Bar = () => {
    const { pathname } = useLocation();
    const currentPath = pathname === '/' ? '~' : `~${pathname}`;

    return (
        <nav className="top-bar" aria-label="Main navigation">
            <Link to="/" className="bar-home">adam@portfolio:{currentPath}$</Link>
            <span className="bar-role">Software Engineer<span className="bar-location"> - Warsaw, PL</span></span>
        </nav>
    );
};

export default Bar;
