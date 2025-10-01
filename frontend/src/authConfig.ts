// src/authConfig.ts
const TENANT = import.meta.env.VITE_AAD_TENANT_ID || "common";
const CLIENT = import.meta.env.VITE_AAD_CLIENT_ID || "00000000-0000-0000-0000-000000000000";

export const msalConfig = {
  auth: {
    clientId: CLIENT,
    authority: `https://login.microsoftonline.com/${TENANT}`,
    redirectUri: window.location.origin,
    postLogoutRedirectUri: window.location.origin,
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: true,
  },
};
