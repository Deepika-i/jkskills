import { Link } from 'react-router-dom';
import { FEATURES } from '../data.js';
import { money } from '../utils.js';

export const SectionHead = ({ h, p }) => (
  <div className="sh"><h2>{h}</h2>{p ? <p>{p}</p> : null}</div>
);

export const Banner = ({ t, p }) => (
  <section className="hero sm"><div className="wrap"><h1>{t}</h1><p>{p}</p></div></section>
);

export const CTA = () => (
  <section className="cta">
    <h2>Ready to start learning?</h2>
    <p>Join thousands of learners and build skills that get you hired.</p>
    <Link className="btn" to="/signup">Create Free Account</Link>
  </section>
);

export const Features = () => (
  <div className="grid g3">
    {FEATURES.map(f => (
      <div className="box hv" key={f[1]}>
        <div className="ic"><i className={`fa ${f[0]}`}></i></div>
        <h3>{f[1]}</h3>
        <p>{f[2]}</p>
      </div>
    ))}
  </div>
);

export const CourseCard = ({ c }) => (
  <article className="card">
    <div className="ch"><i className={`fa ${c.ic}`}></i><span className="tag">{c.cat}</span></div>
    <div className="cb">
      <h3>{c.t}</h3>
      <p>{c.s}</p>
      <div className="meta">
        <span><i className="fa fa-clock-o"></i> {c.dur}</span>
        <span><i className="fa fa-signal"></i> {c.lvl}</span>
      </div>
      <div className="row">
        <b>{money(c.fee)}</b>
        <Link className="btn sm" to={`/course-details?id=${c.id}`}>View Details</Link>
      </div>
    </div>
  </article>
);
