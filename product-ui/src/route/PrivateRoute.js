import React, { useContext } from "react";
import KeycloakContext from "../context/KeycloakContext";

function PrivateRoute({ children }) {
  const keycloak = useContext(KeycloakContext);

  if (!keycloak?.authenticated) {
    keycloak?.login?.();
    return null;
  }

  return children;
}

export default PrivateRoute;
