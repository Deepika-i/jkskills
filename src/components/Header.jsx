import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { COURSES } from '../data.js';
import { useApp } from '../context.jsx';

// [label, path, paths that should highlight it]
const NAV = [
  ['HOME', '/', ['/']],
  ['ABOUT', '/about', ['/about']],
  ['COURSES', '/courses', ['/courses', '/course-details']],
  ['THESIS WRITING SERVICES', '/thesis-writing', ['/thesis-writing']],
  ['CHARITABLE EDUCATION', '/charitable-education', ['/charitable-education']],
  ['CANADIAN IMMIGRATION', '/immigration', ['/immigration']],
  ['CONTACT US', '/contact', ['/contact']]
];

const SOCIAL = ['facebook', 'youtube', 'instagram', 'pinterest', 'linkedin', 'twitter'];

export default function Header() {
  const { user, logout } = useApp();
  const { pathname, key } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);

  // close the mobile menu whenever we navigate
  useEffect(() => { setOpen(false); setShow(false); }, [key]);

  const linkProps = active => (active ? { className: 'active', 'aria-current': 'page' } : {});

  return (
    <div id="site-header">
      <div className="top">
        <div className="wrap">
          <p>Call | WhatsApp: +91-9564768201</p>
          <div className="soc">
            {SOCIAL.map(s => (
              <a key={s} href="#" className={`fa fa-${s}`} aria-label={s} onClick={e => e.preventDefault()}></a>
            ))}
            <span className="auth">
              {user ? (
                <>
                  <Link to="/dashboard">Dashboard</Link>
                  <a href="#" id="logout" onClick={e => { e.preventDefault(); logout(); navigate('/'); }}>Logout</a>
                </>
              ) : (
                <>
                  <Link to="/login">Login</Link>
                  <Link to="/signup">Sign Up</Link>
                </>
              )}
            </span>
          </div>
        </div>
      </div>

      <nav className={`nav${open ? ' open' : ''}`} id="nav">
        <div className="wrap">
          <Link className="brand" to="/">
            <h1>Jk Skills</h1>
            <div className="tag-pill">THE HUB OF KNOWLEDGE<br /><span>BONDING IS OUR TRADE</span></div>
          </Link>
          <button className="burger" id="burger" aria-label="Menu" onClick={() => setOpen(o => !o)}>
            <i className="fa fa-bars"></i>
          </button>
          <ul>
            {NAV.map(([name, to, matches]) => {
              const active = matches.includes(pathname);
              if (name === 'COURSES') {
                return (
                  <li key={name} className={`menu${show ? ' show' : ''}`}>
                    <Link
                      to={to}
                      {...linkProps(active)}
                      onClick={e => {
                        if (window.innerWidth <= 1200) { e.preventDefault(); setShow(s => !s); }
                      }}
                    >{name}</Link>
                    <div className="sub">
                      <Link to="/courses"><b>All Courses</b></Link>
                      {COURSES.map(c => (
                        <Link key={c.id} to={`/course-details?id=${c.id}`}>{c.t}</Link>
                      ))}
                    </div>
                  </li>
                );
              }
              return <li key={name}><Link to={to} {...linkProps(active)}>{name}</Link></li>;
            })}
          </ul>
        </div>
      </nav>
    </div>
  );
}
