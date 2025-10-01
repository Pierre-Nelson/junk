// src/api/chat.ts
import { msalInstance } from "../msalProvider"; // make sure msalProvider actually exports `msalInstance`
import { InteractionRequiredAuthError, AccountInfo } from "@azure/msal-browser";

const API_SCOPES = (import.meta.env.VITE_API_SCOPES || "")
  .split(/\s+/)
  .filter(Boolean);

async function getAccessToken(account?: AccountInfo): Promise<string> {
  const acct =
    account ??
    msalInstance.getActiveAccount() ??
    msalInstance.getAllAccounts()[0];
  if (!acct) throw new Error("Not signed in");
  if (API_SCOPES.length === 0) throw new Error("API scope not configured (VITE_API_SCOPES)");

  try {
    const r = await msalInstance.acquireTokenSilent({ account: acct, scopes: API_SCOPES });
    return r.accessToken;
  } catch (e) {
    if (e instanceof InteractionRequiredAuthError) {
      const r = await msalInstance.acquireTokenPopup({ account: acct, scopes: API_SCOPES });
      return r.accessToken;
    }
    throw e;
  }
}

export async function chat(messages: any[], context: any = {}, session_state?: string) {
  const token = await getAccessToken();

  const resp = await fetch("/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ messages, context, session_state }),
  });

  if (!resp.ok) {
    const txt = await resp.text().catch(() => "");
    try {
      const j = JSON.parse(txt);
      throw new Error(j?.error || `Chat failed: ${resp.status}`);
    } catch {
      throw new Error(txt || `Chat failed: ${resp.status}`);
    }
  }
  return resp.json();
}