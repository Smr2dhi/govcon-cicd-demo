import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import keycloak from "./config/keycloak-config";
import KeycloakContext from "./context/KeycloakContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
const skipAuth = process.env.REACT_APP_SKIP_AUTH === "true";

const devAuthFallback = {
  authenticated: true,
  token: null,
  tokenParsed: { preferred_username: "dev-user", name: "Dev User" },
  login: () => {},
  logout: () => {},
};

const renderApp = (authValue) => {
  root.render(
    <React.StrictMode>
      <KeycloakContext.Provider value={authValue}>
        <App />
      </KeycloakContext.Provider>
    </React.StrictMode>
  );
};

if (skipAuth) {
  renderApp(devAuthFallback);
} else {
  keycloak
    .init({ onLoad: "check-sso", checkLoginIframe: false })
    .then(() => {
      renderApp(keycloak);
    })
    .catch((err) => {
      console.warn("Keycloak init failed, falling back to unauthenticated keycloak object:", err);
      renderApp(keycloak);
    });
}

reportWebVitals();
