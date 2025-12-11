import { createContext, useContext, useEffect, useState } from "react";
// import helpers

export const registerContext = createContext();

export const RegisterProvider = ({ children }) => {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState("signup");

  // fill input for form
  const handleInput = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 useEffect(()=> {
    console.log(step, form);
 }, [step])

  // hanlde sign up
  const handleSignUp = () => {
    setLoading(true);
    setStep("otp");
    setLoading(false);
  };

  // handle verify otp
  const handleVerifyOtp = () => {
    setLoading(true);
    setStep("login");
    setLoading(false);
  };

  // handle login
  const handleLogin = () => {};

  return (
    <registerContext.Provider
      value={{
        form,
        step,
        loading,
        message,

        handleInput,
        handleSignUp,
        handleVerifyOtp,
        handleLogin,
      }}
    >
      {children}
    </registerContext.Provider>
  );
};

export const useRegister = () => useContext(registerContext);
