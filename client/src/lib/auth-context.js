// client/src/lib/auth-context.js
//
// The context object and the useAuth() hook. The provider component
// lives in its own .jsx file so that file only exports a component.

import { createContext, useContext } from "react";

export const AuthContext = createContext(null);

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) {
    throw new Error("useAuth() must be used inside <AuthProvider>");
  }
  return auth;
}
