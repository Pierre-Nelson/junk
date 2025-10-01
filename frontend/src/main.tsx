import "./index.css";
import { createRoot } from "react-dom/client";
import App from "./App";
import { withMsalProvider } from "./msalProvider";

const RootWithAuth = withMsalProvider(App);
createRoot(document.getElementById("root")!).render(<RootWithAuth />);
