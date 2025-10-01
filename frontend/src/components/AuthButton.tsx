import React from "react";
import { useMsal } from "@azure/msal-react";

export default function AuthButton() {
  const { instance, accounts } = useMsal();
  const account = accounts[0];

  const login = async () => {
    try {
      await instance.loginRedirect({ scopes: [] });
    } catch (e) {
      console.error("Login failed:", e);
      alert("Login failed. See console for details.");
    }
  };

  const logout = () => {
    instance.logoutRedirect();
  };

  if (account) {
    const name = account.name || account.username;
    return (
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <span>Hi, {name}</span>
        <button onClick={logout}>Sign out</button>
      </div>
    );
  }
  return <button onClick={login}>Sign in</button>;
}
