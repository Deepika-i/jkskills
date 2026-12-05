import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CATS, COURSES, TESTI } from '../data.js';
import { initials, usePageTitle } from '../utils.js';
import { CTA, CourseCard, Features, SectionHead } from '../components/Common.jsx';

// counts up from 0 to n, same timing as the original site
function Counter({ n }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i += Math.ceil(n / 40);
      if (i >= n) { i = n; clearInterval(t); }
      setV(i);
    }, 30);
    return () => clearInterval(t);
  }, [n]);
  return <b>{v}</b>;
}

export default function Home() {
  usePageTitle('Home | Jk Skills');
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');

  const search = e => {
    e.preventDefault();
    navigate(`/courses?q=${encodeURIComponent(q)}&cat=${encodeURIComponent(cat)}`);
  };

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Welcome to <span>Jk Skills</span></h1>
          <p>The hub of knowledge. Learn computer, programming, data and marketing skills from expert trainers, and get placement support since 2010.</p>
          <div className="btns">
            <Link className="btn" to="/courses">Explore Courses</Link>
            <Link className="btn out" to="/about">About Us</Link>
          </div>
        </div>
      </section>

      <div className="wrap">
        <form className="search" id="hs" onSubmit={search}>
          <input id="hq" placeholder="Search courses, e.g. Python, SQL, SEO" aria-label="Search courses" value={q} onChange={e => setQ(e.target.value)} />
          <select id="hc" aria-label="Category" value={cat} onChange={e => setCat(e.target.value)}>
            <option value="">All categories</option>
            {CATS.map(c => <option key={c[0]}>{c[0]}</option>)}
          </select>
          <button className="btn">Search</button>
        </form>
      </div>

      <section className="stats">
        <div className="wrap grid g4">
          {[['fa-book', 22, 'Courses'], ['fa-user', 347, 'Classes'], ['fa-thumbs-up', 290, 'Placements'], ['fa-graduation-cap', 68, 'Projects']].map(s => (
            <div key={s[2]}><i className={`fa ${s[0]}`}></i><Counter n={s[1]} />{s[2]}</div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead h="Browse by Category" p="Pick a path that matches your goals" />
          <div className="grid g4">
            {CATS.map(c => (
              <Link className="cat" key={c[0]} to={`/courses?cat=${encodeURIComponent(c[0])}`}>
                <i className={`fa ${c[1]}`}></i>
                <h3 style={{ color: 'var(--navy)' }}>{c[0]}</h3>
                <small>{COURSES.filter(x => x.cat === c[0]).length} course(s)</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <SectionHead h="Our Popular Courses" p="Most-loved by our students" />
          <div className="grid g3">
            {COURSES.slice(0, 6).map(c => <CourseCard key={c.id} c={c} />)}
          </div>
          <p style={{ textAlign: 'center', marginTop: 30 }}><Link className="btn" to="/courses">View All Courses</Link></p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead h="Why Choose JKSkillhub?" p="A pioneer in computer education since 2010, with 200+ people coached" />
          <Features />
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <SectionHead h="What Our Students Say" />
          <div className="grid g3">
            {TESTI.map(t => (
              <div className="box" key={t[0]}>
                <div className="stars">★★★★★</div>
                <p className="quote">"{t[2]}"</p>
                <div className="who">
                  <div className="av">{initials(t[0])}</div>
                  <div><b>{t[0]}</b><br /><small>{t[1]}</small></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
