import { Link } from 'react-router-dom';
import { SERVICES } from '../data.js';
import { usePageTitle } from '../utils.js';
import { Banner, SectionHead } from '../components/Common.jsx';

export default function ServicePage({ k }) {
  const s = SERVICES[k];
  usePageTitle(`${s.t} | Jk Skills`);
  return (
    <>
      <Banner t={s.t} p={s.intro} />
      <section className="sec">
        <div className="wrap">
          <SectionHead h="What We Offer" />
          <div className="grid g4">
            {s.pts.map(p => (
              <div className="box hv" key={p[1]}>
                <div className="ic"><i className={`fa ${p[0]}`}></i></div>
                <h3>{p[1]}</h3>
                <p>{p[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="cta">
        <h2>Need help with {s.t.toLowerCase()}?</h2>
        <p>Talk to our team for a free first consultation.</p>
        <Link className="btn" to="/contact">Contact Us</Link>
      </section>
    </>
  );
}
