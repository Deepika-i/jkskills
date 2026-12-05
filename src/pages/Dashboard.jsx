import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { COURSES } from '../data.js';
import { LS, getEnrolled, initials, usePageTitle } from '../utils.js';
import { useApp } from '../context.jsx';

export default function Dashboard() {
  usePageTitle('Student Dashboard | Jk Skills');
  const { user, toast } = useApp();
  const [, setTick] = useState(0);

  if (!user) return <Navigate to="/login?next=/dashboard" replace />;

  const en = getEnrolled(user.email)
    .map(e => ({ ...e, c: COURSES.find(c => c.id === e.id) }))
    .filter(e => e.c);
  const act = en.filter(e => e.p < 100);
  const done = en.filter(e => e.p >= 100);

  const bump = id => {
    const list = getEnrolled(user.email).map(x => ({ ...x }));
    const x = list.find(i => i.id === id);
    x.p = Math.min(100, x.p + 10);
    LS.set('jk_enrolled_' + user.email, list);
    if (x.p === 100) toast('Course completed. Congratulations!');
    setTick(t => t + 1);
  };

  return (
    <section className="sec">
      <div className="wrap dl" id="dash">
        <aside className="box pr side" style={{ padding: 26 }}>
          <div className="av">{initials(user.name)}</div>
          <h3>{user.name}</h3>
          <p style={{ fontSize: 14, color: '#666' }}>{user.email}</p>
          <ul>
            <li><span>Enrolled</span><b>{en.length}</b></li>
            <li><span>In progress</span><b>{act.length}</b></li>
            <li><span>Completed</span><b>{done.length}</b></li>
          </ul>
          <Link className="btn sm" to="/courses">Browse Courses</Link>
        </aside>

        <div>
          <h2>My Enrolled Courses</h2>
          <div style={{ marginTop: 14 }}>
            {act.length ? act.map(e => (
              <div className="box" style={{ marginBottom: 14 }} key={e.id}>
                <div className="row"><h3>{e.c.t}</h3><b>{e.p}%</b></div>
                <div className="bar"><i style={{ width: `${e.p}%` }}></i></div>
                <div className="row">
                  <small>{e.c.dur} · {e.c.lvl}</small>
                  <button className="btn sm" data-id={e.id} onClick={() => bump(e.id)}>Continue Learning (+10%)</button>
                </div>
              </div>
            )) : (
              <div className="box empty">You have no courses in progress yet.<br /><br /><Link className="btn sm" to="/courses">Find a course</Link></div>
            )}
          </div>

          <h2 style={{ marginTop: 30 }}>Completed Courses</h2>
          <div style={{ marginTop: 14 }}>
            {done.length ? done.map(e => (
              <div className="box row" style={{ marginBottom: 10 }} key={e.id}>
                <span><i className="fa fa-check-circle" style={{ color: '#1a8a3c' }}></i> <b>{e.c.t}</b></span>
                <span>Certificate ready</span>
              </div>
            )) : <div className="box empty">Finish a course to see it here.</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
