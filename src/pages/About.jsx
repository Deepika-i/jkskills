import { FACULTY } from '../data.js';
import { initials, usePageTitle } from '../utils.js';
import { Banner, CTA, Features, SectionHead } from '../components/Common.jsx';

export default function About() {
  usePageTitle('About Us | Jk Skills');
  return (
    <>
      <Banner t="About Us" p="Bonding is our trade" />

      <section className="sec">
        <div className="wrap split">
          <div>
            <h2>Who We Are</h2>
            <p style={{ margin: '12px 0' }}>JKSKILLHUB Institute has been a pioneer in computer education since 2010 from Sector 20, Panchkula. Our expert trainers have coached over 200 individuals, and our curriculum comes loaded with benefits that are hard to find these days.</p>
            <p>Alongside classroom training we offer thesis and research assistance, charitable education and Canadian immigration guidance, so learners get support at every stage of their journey.</p>
          </div>
          <img src="/assets/img/li.jpg" alt="Students in class" />
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap grid g2">
          <div className="box">
            <div className="ic"><i className="fa fa-bullseye"></i></div>
            <h3>Our Mission</h3>
            <p>To give every learner practical, industry-ready skills through hands-on teaching, live projects and honest career support.</p>
          </div>
          <div className="box">
            <div className="ic"><i className="fa fa-eye"></i></div>
            <h3>Our Vision</h3>
            <p>To be the hub of knowledge where talent is refined and everyone, whatever their background, can build a better future through education.</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead h="Our Team" p="Trainers who care about your progress" />
          <div className="grid g4">
            {FACULTY.map(f => (
              <div className="box tm hv" key={f[0]}>
                <div className="av">{initials(f[0])}</div>
                <h3>{f[0]}</h3>
                <small>{f[1]}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <SectionHead h="Why Learn With Us?" />
          <Features />
        </div>
      </section>

      <section className="sec" id="certificates">
        <div className="wrap">
          <SectionHead h="Certificates and Students" p="Learners who completed their training with us" />
          <div className="photos">
            <img src="/assets/img/d1.jpg" alt="Certificate" />
            <img src="/assets/img/d2.jpg" alt="Certificate" />
            <img src="/assets/img/st1.png" alt="Student with certificate" />
            <img src="/assets/img/st2.png" alt="Student with certificate" />
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
