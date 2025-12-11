import React from "react";
import { useRegister } from "../contexts/registerContext";

function Login() {
  const { form } = useRegister();
  return <div>{form?.email ? form?.email : " no"}</div>;
}

export default Login;
