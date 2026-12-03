// client/src/lib/auth.js
//
// localStorage helpers for the token and the signed-in user.
// Components shouldn't call these directly, they go through useAuth()
// so React state and storage don't drift apart.

const TOKEN_KEY = "inkwell_access_token";
const USER_KEY = "inkwell_user";

export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function saveUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null; // bad JSON in storage, just act signed out
  }
}

export function clearUser() {
  localStorage.removeItem(USER_KEY);
}
