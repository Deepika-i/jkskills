import { useState } from 'react';
import { mail, need, usePageTitle, validate } from '../utils.js';
import { Banner } from '../components/Common.jsx';

const EMPTY = { name: '', email: '', subject: 'Course enquiry', message: '' };

export default function Contact() {
  usePageTitle('Contact Us | Jk Skills');
  const [v, setV] = useState(EMPTY);
  const [errs, setErrs] = useState({});
  const [ok, setOk] = useState(false);

  const set = e => setV({ ...v, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    const er = validate(v, {
      name: need('Name'),
      email: mail,
      message: x => (x.length < 10 ? 'Please write at least 10 characters' : '')
    });
    setErrs(er);
    if (Object.keys(er).length === 0) { setV(EMPTY); setOk(true); } else setOk(false);
  };

  return (
    <>
      <Banner t="Contact Us" p="We would love to hear from you" />
      <section className="sec">
        <div className="wrap grid g2">
          <div className="box" style={{ padding: 30 }}>
            <h2>Send a Message</h2>
            <form className="f" id="cf" noValidate style={{ marginTop: 14 }} onSubmit={submit}>
              <div><label>Full Name</label><input name="name" value={v.name} onChange={set} /><small>{errs.name}</small></div>
              <div><label>Email</label><input name="email" type="email" value={v.email} onChange={set} /><small>{errs.email}</small></div>
              <div>
                <label>Subject</label>
                <select name="subject" value={v.subject} onChange={set}>
                  <option>Course enquiry</option>
                  <option>Thesis writing</option>
                  <option>Charitable education</option>
                  <option>Immigration</option>
                  <option>Other</option>
                </select>
              </div>
              <div><label>Message</label><textarea name="message" rows="5" value={v.message} onChange={set}></textarea><small>{errs.message}</small></div>
              <button className="btn">Send Message</button>
            </form>
            <div className="msg" id="ok" style={{ display: ok ? 'block' : 'none' }}>Thank you! Your message has been received. We will get back to you soon.</div>
          </div>

          <div>
            <div className="ci"><div className="ic"><i className="fa fa-phone"></i></div><div><b>Phone / WhatsApp</b><br />+91-9564768201<br />+91-91596-30757</div></div>
            <div className="ci"><div className="ic"><i className="fa fa-envelope"></i></div><div><b>Email</b><br />info@jkskillhub.com</div></div>
            <div className="ci"><div className="ic"><i className="fa fa-map-pin"></i></div><div><b>Address</b><br />JKSkillhub Institute, Sector 20,<br />Panchkula</div></div>
            <div className="ci"><div className="ic"><i className="fa fa-clock-o"></i></div><div><b>Hours</b><br />Mon to Sat, 9:00 AM to 6:00 PM</div></div>
          </div>
        </div>
      </section>
    </>
  );
}
