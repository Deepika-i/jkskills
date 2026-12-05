import { useEffect } from 'react';

// localStorage helpers (same keys as the original site, so existing accounts keep working)
export const LS = {
  get: (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del: k => { try { localStorage.removeItem(k); } catch (e) {} }
};

export const getSession = () => LS.get('jk_session', null);
export const getUsers = () => LS.get('jk_users', {});
export const getEnrolled = email => LS.get('jk_enrolled_' + email, []);
export const setEnrolled = (email, list) => LS.set('jk_enrolled_' + email, list);

export const money = n => '₹' + n.toLocaleString('en-IN');
export const initials = n => n.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

// Form helpers
export const need = l => v => (v ? '' : l + ' is required');
export const mail = v => (!v ? 'Email is required' : /^\S+@\S+\.\S+$/.test(v) ? '' : 'Enter a valid email');

// Returns an object of { fieldName: errorMessage } (empty object = valid)
export function validate(values, rules) {
  const errs = {};
  for (const [n, fn] of Object.entries(rules)) {
    const m = fn(String(values[n] ?? '').trim(), values);
    if (m) errs[n] = m;
  }
  return errs;
}

export function usePageTitle(title) {
  useEffect(() => { document.title = title; }, [title]);
}
