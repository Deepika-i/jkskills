import { Link } from 'react-router-dom';
import { COURSES } from '../data.js';

export default function Footer() {
  return (
    <div id="site-footer">
      <footer>
        <div className="wrap grid g4">
          <div>
            <img src="/assets/img/logo.png" width="150" alt="JK Skills" />
            <p style={{ marginTop: 12 }}>Bonding is our trade. It's about giving you the most refined academic talent out there. You are the centre piece.</p>
          </div>
          <div>
            <h3>Address</h3>
            <p><i className="fa fa-phone fi"></i>+91-91596-30757</p>
            <p><i className="fa fa-map-pin fi"></i>JKSkillhub Institute, Sector 20, Panchkula</p>
            <p><i className="fa fa-envelope fi"></i>info@jkskillhub.com</p>
            <div className="fsoc" style={{ marginTop: 10 }}>
              {['facebook', 'twitter', 'instagram', 'linkedin', 'pinterest'].map(s => (
                <a key={s} href="#" className={`fa fa-${s}`} aria-label={s} onClick={e => e.preventDefault()}></a>
              ))}
            </div>
          </div>
          <div>
            <h3>Useful Links</h3>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/charitable-education">Charitable Donations</Link></li>
              <li><Link to="/about#certificates">Certificates</Link></li>
              <li><Link to="/immigration">Immigration</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h3>Courses</h3>
            <ul>
              {COURSES.slice(0, 5).map(c => (
                <li key={c.id}><Link to={`/course-details?id=${c.id}`}>{c.t}</Link></li>
              ))}
              <li><Link to="/courses">View all courses</Link></li>
            </ul>
          </div>
        </div>
        <div className="copy">{'Copyright 2024 "All Right Reserved" JKSkillhub Institute'}</div>
      </footer>
    </div>
  );
}
