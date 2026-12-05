import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATS, COURSES } from '../data.js';
import { usePageTitle } from '../utils.js';
import { Banner, CourseCard } from '../components/Common.jsx';

export default function Courses() {
  usePageTitle('Courses | Jk Skills');
  const [params] = useSearchParams();
  const [cat, setCat] = useState(params.get('cat') || '');
  const [q, setQ] = useState(params.get('q') || '');
  const [lv, setLv] = useState('');

  // keep filters in sync if the URL changes while this page is open
  useEffect(() => {
    setCat(params.get('cat') || '');
    setQ(params.get('q') || '');
  }, [params]);

  const ql = q.toLowerCase();
  const r = COURSES.filter(c =>
    (!cat || c.cat === cat) &&
    (!lv || c.lvl === lv) &&
    (c.t + c.s + c.topics.join(' ')).toLowerCase().includes(ql)
  );

  return (
    <>
      <Banner t="All Courses" p="Find the right course for your career" />
      <section className="sec">
        <div className="wrap">
          <form className="search" style={{ margin: '0 auto 20px' }} onSubmit={e => e.preventDefault()}>
            <input id="q" placeholder="Search courses or topics" aria-label="Search" value={q} onChange={e => setQ(e.target.value)} />
            <select id="lv" aria-label="Level" value={lv} onChange={e => setLv(e.target.value)}>
              <option value="">All levels</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </form>

          <div className="chips" id="chips" style={{ justifyContent: 'center' }}>
            <button className={`chip${cat === '' ? ' on' : ''}`} onClick={() => setCat('')}>All</button>
            {CATS.map(c => (
              <button key={c[0]} className={`chip${cat === c[0] ? ' on' : ''}`} onClick={() => setCat(c[0])}>{c[0]}</button>
            ))}
          </div>

          <p id="cnt" style={{ textAlign: 'center', marginBottom: 20, color: '#666' }}>{r.length} course(s) found</p>

          <div className="grid g3" id="list">
            {r.length
              ? r.map(c => <CourseCard key={c.id} c={c} />)
              : <div className="empty" style={{ gridColumn: '1/-1' }}>No courses match your search. Try different keywords.</div>}
          </div>
        </div>
      </section>
    </>
  );
}
