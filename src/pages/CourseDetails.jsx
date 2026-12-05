import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { COURSES, FACULTY, INSTRUCTOR } from '../data.js';
import { getEnrolled, initials, money, setEnrolled, usePageTitle } from '../utils.js';
import { useApp } from '../context.jsx';
import { Banner } from '../components/Common.jsx';

export default function CourseDetails() {
  const [params] = useSearchParams();
  const id = params.get('id');
  const c = COURSES.find(x => x.id === id);
  usePageTitle(c ? `${c.t} | Jk Skills` : 'Course Details | Jk Skills');

  const navigate = useNavigate();
  const { user, toast } = useApp();
  const [, setTick] = useState(0);

  if (!c) {
    return (
      <>
        <Banner t="Course not found" p="The course you asked for does not exist." />
        <div className="wrap empty"><Link className="btn" to="/courses">Browse all courses</Link></div>
      </>
    );
  }

  const f = FACULTY[INSTRUCTOR[c.cat]];
  const isEnrolled = !!user && getEnrolled(user.email).some(e => e.id === id);

  const enroll = () => {
    if (isEnrolled) { navigate('/dashboard'); return; }
    if (!user) {
      toast('Please login to enroll');
      setTimeout(() => navigate('/login?next=' + encodeURIComponent('/course-details?id=' + id)), 900);
      return;
    }
    setEnrolled(user.email, [...getEnrolled(user.email), { id, p: 0 }]);
    toast('Enrolled successfully!');
    setTick(t => t + 1);
  };

  return (
    <>
      <Banner t={c.t} p={c.s} />
      <section className="sec">
        <div className="wrap dl">
          <div>
            <h2>About This Course</h2>
            <p style={{ margin: '10px 0 18px' }}>{c.s} This {c.lvl.toLowerCase()}-level programme runs for {c.dur} with practical lab sessions, assignments and a final project.</p>
            <div className="pills"><b>You will learn:</b> {c.topics.map(t => <span key={t}>{t}</span>)}</div>

            <h2 style={{ margin: '30px 0 12px' }}>Curriculum</h2>
            {c.topics.map((t, i) => (
              <details key={t} open={i === 0}>
                <summary>Module {i + 1}: {t}</summary>
                <p>Concepts and demonstrations, guided hands-on lab practice, and a short assessment to check your understanding.</p>
              </details>
            ))}

            <h2 style={{ margin: '30px 0 12px' }}>Your Instructor</h2>
            <div className="box ins">
              <div className="av">{initials(f[0])}</div>
              <div>
                <h3>{f[0]}</h3>
                <p>{f[1]} at JKSkillhub Institute, with 10+ years of teaching and industry experience.</p>
              </div>
            </div>
          </div>

          <aside className="box side" style={{ padding: 24 }}>
            <h3 style={{ fontSize: '1.8rem', color: 'var(--maroon)' }}>{money(c.fee)}</h3>
            <ul>
              <li><span><i className="fa fa-clock-o"></i> Duration</span><b>{c.dur}</b></li>
              <li><span><i className="fa fa-signal"></i> Level</span><b>{c.lvl}</b></li>
              <li><span><i className="fa fa-folder-o"></i> Category</span><b>{c.cat}</b></li>
              <li><span><i className="fa fa-certificate"></i> Certificate</span><b>Yes</b></li>
            </ul>
            <button className="btn" style={{ width: '100%' }} id="enroll" onClick={enroll}>
              {isEnrolled ? 'Enrolled ✓ Go to Dashboard' : 'Enroll Now'}
            </button>
            <p style={{ textAlign: 'center', marginTop: 12, fontSize: 13 }}>
              Questions? <Link to="/contact" style={{ color: 'var(--maroon)', fontWeight: 'bold' }}>Contact us</Link>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
