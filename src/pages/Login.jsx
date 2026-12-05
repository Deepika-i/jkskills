import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { getUsers, mail, need, usePageTitle, validate } from '../utils.js';
import { useApp } from '../context.jsx';

export default function Login() {
  usePageTitle('Login | Jk Skills');
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { login, toast } = useApp();
  const [v, setV] = useState({ email: '', password: '' });
  const [errs, setErrs] = useState({});
  const [fail, setFail] = useState('');

  const set = e => setV({ ...v, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    const er = validate(v, { email: mail, password: need('Password') });
    setErrs(er);
    if (Object.keys(er).length) return;

    const email = v.email.trim().toLowerCase();
    const u = getUsers()[email];
    if (!u || u.password !== v.password) { setFail('Incorrect email or password.'); return; }

    login({ name: u.name, email });
    const next = params.get('next');
    navigate(next && /^\/(?!\/)/.test(next) ? next : '/dashboard');
  };

  return (
    <div className="box fw">
      <h2>Welcome Back</h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: 18 }}>Login to continue learning</p>
      <form className="f" id="lf" noValidate onSubmit={submit}>
        <div><label>Email</label><input name="email" type="email" autoComplete="email" value={v.email} onChange={set} /><small>{errs.email}</small></div>
        <div><label>Password</label><input name="password" type="password" autoComplete="current-password" value={v.password} onChange={set} /><small>{errs.password}</small></div>
        <button className="btn">Login</button>
      </form>
      <div className="msg err" id="ok" style={{ display: fail ? 'block' : 'none' }}>{fail}</div>
      <p className="fp"><a href="#" id="fg" onClick={e => { e.preventDefault(); toast('Password reset will be available once the backend is added'); }}>Forgot password?</a></p>
      <p className="fp">New here? <Link to="/signup">Sign up</Link></p>
    </div>
  );
}
