// Minimal config that won't crash if envs are missing
const TENANT = import.meta.env.VITE_AAD_TENANT_ID || "common";
const CLIENT = import.meta.env.VITE_AAD_CLIENT_ID || "00000000-0000-0000-0000-000000000000";

export const msalConfig = {
  auth: {
    clientId: CLIENT,
    authority: `https://login.microsoftonline.com/${TENANT}`,
    redirectUri: window.location.origin,          // http://localhost:3000 for dev
    postLogoutRedirectUri: window.location.origin // same as above
  },
  cache: {
    cacheLocation: "localStorage",
    // set true to be extra safe with some browsers
    storeAuthStateInCookie: true
  }
};
