import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LS, getUsers, mail, need, usePageTitle, validate } from '../utils.js';
import { useApp } from '../context.jsx';

export default function Signup() {
  usePageTitle('Sign Up | Jk Skills');
  const navigate = useNavigate();
  const { login } = useApp();
  const [v, setV] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errs, setErrs] = useState({});
  const [fail, setFail] = useState('');

  const set = e => setV({ ...v, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    const er = validate(v, {
      name: need('Full name'),
      email: mail,
      password: x => (x.length < 6 ? 'Use at least 6 characters' : ''),
      confirm: (x, all) => (x !== all.password ? 'Passwords do not match' : '')
    });
    setErrs(er);
    if (Object.keys(er).length) return;

    const email = v.email.trim().toLowerCase();
    const all = getUsers();
    if (all[email]) { setFail('An account with this email already exists.'); return; }

    all[email] = { name: v.name.trim(), password: v.password };
    LS.set('jk_users', all);
    login({ name: all[email].name, email });
    navigate('/dashboard');
  };

  return (
    <div className="box fw">
      <h2>Create Account</h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: 18 }}>Start your learning journey</p>
      <form className="f" id="sf" noValidate onSubmit={submit}>
        <div><label>Full Name</label><input name="name" autoComplete="name" value={v.name} onChange={set} /><small>{errs.name}</small></div>
        <div><label>Email</label><input name="email" type="email" autoComplete="email" value={v.email} onChange={set} /><small>{errs.email}</small></div>
        <div><label>Password</label><input name="password" type="password" autoComplete="new-password" value={v.password} onChange={set} /><small>{errs.password}</small></div>
        <div><label>Confirm Password</label><input name="confirm" type="password" autoComplete="new-password" value={v.confirm} onChange={set} /><small>{errs.confirm}</small></div>
        <button className="btn">Register</button>
      </form>
      <div className="msg err" id="ok" style={{ display: fail ? 'block' : 'none' }}>{fail}</div>
      <p className="fp">Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}
