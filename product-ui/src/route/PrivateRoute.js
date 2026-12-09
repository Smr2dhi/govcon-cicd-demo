import React, { useContext } from "react";
import KeycloakContext from "../context/KeycloakContext";

function PrivateRoute({ children }) {
  const keycloak = useContext(KeycloakContext);
  const skipAuth = process.env.REACT_APP_SKIP_AUTH === "true";

  if (skipAuth) {
    return children;
  }

  if (!keycloak?.authenticated) {
    keycloak?.login?.();
    return null;
  }

  return children;
}

export default PrivateRoute;
