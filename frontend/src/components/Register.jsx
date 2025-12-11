import React from "react";

import Signup from "./Signup";
import Login from "./Login";
import Otp from "./Otp";

import { useRegister } from "../contexts/registerContext.jsx";

function Register() {
  const { step } = useRegister();

  return (
    <div>
      {step === "signup" && <Signup />}
      {step === "otp" && <Otp />}
      {step === "login" && <Login />}
    </div>
  );
}

export default Register;
