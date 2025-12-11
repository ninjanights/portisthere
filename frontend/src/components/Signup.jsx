import React, { useEffect, useState } from "react";
import * as Yup from "yup";

import { useRegister } from "../contexts/registerContext";

function Signup() {
  const { handleInput, step, form, handleSignUp } = useRegister();
  const [eMessage, setEMessage] = useState("");

  const emailFormat = Yup.string().email("Invalid Email format.");

  // handle signup
  const handleSubmit = (e) => {
    e.preventDefault();
    const res = handleSignUp();
  };

  // debounce to check if email format is OK.
  useEffect(() => {
    if (!form?.email) {
      setEMessage("");
      return;
    }
    const timer = setTimeout(async () => {
      try {
        await emailFormat.validate(form?.email);
        setEMessage("");
      } catch (e) {
        setEMessage(e.message);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [form?.email]);

  // clear eMessage
  useEffect(() => {
    if (eMessage) {
      const erase = setTimeout(() => setEMessage(""), 3000);
      return () => clearTimeout(erase);
    }
  }, [eMessage]);

  return (
    <div className="flex flex-col items-center justify-center gap-8">
      <h1 className="my-4 text-xl font-black text-neutral-500">
        Create an Account
      </h1>
      <p className="text-xs text-pink-500">{eMessage && eMessage}</p>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center justify-center gap-4"
      >
        <div className="flex w-full items-baseline justify-between gap-4 rounded-xl bg-neutral-800 p-6">
          <label className="text-[12px] font-bold" htmlFor="username">
            Username
          </label>
          <input
            name="username"
            value={form?.username}
            id="username"
            className="text-small h-12 w-50 rounded border-none px-2 py-1 text-neutral-500 outline-none select-none focus:border-none focus:ring-0 focus:outline-none"
            placeholder="Take an Username"
            type="text"
            onChange={handleInput}
          ></input>
        </div>
        <div className="flex w-full items-baseline justify-between gap-4 rounded-xl bg-neutral-800 p-6">
          <label className="text-[12px] font-bold" htmlFor="email">
            Email
          </label>
          <input
            value={form?.email}
            name="email"
            id="email"
            className="text-small h-12 w-50 rounded border-none px-2 py-1 text-neutral-500 outline-none select-none focus:border-none focus:ring-0 focus:outline-none"
            placeholder="Your Email"
            type="email"
            onChange={handleInput}
          ></input>
        </div>
        <div className="flex w-full items-baseline justify-between gap-4 rounded-xl bg-neutral-800 p-6">
          <label className="text-[12px] font-bold" htmlFor="password">
            Password
          </label>
          <input
            name="password"
            value={form?.password}
            id="password"
            className="text-small h-12 w-50 rounded border-none px-2 py-1 text-neutral-500 outline-none select-none focus:border-none focus:ring-0 focus:outline-none"
            placeholder="Your Password"
            type="password"
            onChange={handleInput}
          ></input>
        </div>

        <button
          type="submit"
          className="m-0 my-8 cursor-pointer rounded border-none bg-yellow-900 p-0 px-3 py-2 font-bold text-neutral-900 outline-none hover:bg-yellow-800 focus:outline-none"
        >
          Sign up
        </button>
      </form>
    </div>
  );
}

export default Signup;
