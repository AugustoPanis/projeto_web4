import { auth } from './firebase.js';
import { onAuthStateChanged } from 'firebase/auth';

let role = null;
let ready;
const readyPromise = new Promise((r) => (ready = r));

onAuthStateChanged(auth, async (user) => {
  role = user ? (await user.getIdTokenResult()).claims.role || null : null;
  applyMenuVisibility();
  ready();
});

export const authReady = () => readyPromise;
export const getRole = () => role;

export function applyMenuVisibility() {
  document.querySelectorAll('[data-hide-for]').forEach((el) => {
    el.hidden = el.dataset.hideFor.split(',').includes(role);
  });
}