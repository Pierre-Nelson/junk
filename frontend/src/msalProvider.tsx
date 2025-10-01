// src/msalProvider.tsx
import { PublicClientApplication } from "@azure/msal-browser";
import { MsalProvider } from "@azure/msal-react";
import { msalConfig } from "./authConfig";

export const pca = new PublicClientApplication(msalConfig);

export function withMsalProvider(Component: React.ComponentType) {
  return function Wrapped() {
    return (
      <MsalProvider instance={pca}>
        <Component />
      </MsalProvider>
    );
  };
}
