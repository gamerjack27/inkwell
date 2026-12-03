// client/src/components/AuthProvider.jsx
//
// Keeps the signed-in user in React state so the NavBar updates the
// moment someone logs in or out. Storage is a copy, so a refresh
// keeps you signed in.

import { useState } from "react";
import { AuthContext } from "../lib/auth-context";
import {
  getToken,
  getUser,
  saveToken,
  saveUser,
  clearToken,
  clearUser,
} from "../lib/auth";

export function AuthProvider({ children }) {
  // only trust the stored user if there's also a token
  const [user, setUser] = useState(() => (getToken() ? getUser() : null));

  function signIn({ accessToken, user }) {
    saveToken(accessToken);
    saveUser(user);
    setUser(user);
  }

  function signOut() {
    clearToken();
    clearUser();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
