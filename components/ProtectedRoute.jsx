import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { token } = useContext(AuthContext);
  console.log(token);
  //'asdasdasfasd'
  //falsy values: false, 0, '', null, undefined
  //truthy values: {}
  //token = false
  //token = ''

  if (!token) {
    return <Navigate to="/login" />;
  }

  return children;
}
