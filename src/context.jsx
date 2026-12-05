import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { LS, getSession } from './utils.js';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => getSession());
  const [msg, setMsg] = useState('');
  const [on, setOn] = useState(false);
  const timer = useRef();

  const toast = useCallback(m => {
    setMsg(m);
    setOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(false), 2800);
  }, []);

  const login = u => { LS.set('jk_session', u); setUser(u); };
  const logout = () => { LS.del('jk_session'); setUser(null); };

  return (
    <Ctx.Provider value={{ user, login, logout, toast }}>
      {children}
      <div id="toast" className={on ? 'on' : ''}>{msg}</div>
    </Ctx.Provider>
  );
}
