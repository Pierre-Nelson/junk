import { useEffect, useRef } from "react";
import { useMsal } from "@azure/msal-react";

const POST_LOGIN_KEY = "hb:postLoginTarget";
const isEdge = /Edg\//.test(navigator.userAgent);

export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const { instance, accounts } = useMsal();
  const authed = accounts.length > 0;
  const redirectStarted = useRef(false);

  useEffect(() => {
    if (!authed && !redirectStarted.current) {
      redirectStarted.current = true;
      sessionStorage.setItem("hb:postLoginTarget", "benchscope");
//      if (isEdge) {
      instance.loginPopup({ scopes: [] }).then(() => {
        window.location.reload(); // reload to let MSAL see the account
      });
//      } else {
//        instance.loginRedirect({ scopes: [] });
//      }      
      instance.loginRedirect({ scopes: [] }); // same tab redirect
      
    }
  }, [authed, instance]);

  if (!authed) return null; // brief blank while redirecting
  return <>{children}</>;
}
