import React, { useState } from "react";
import { useRegister } from "../contexts/registerContext";

function Otp() {
  const [otp, setOtp] = useState("");
  const { form, handleVerifyOtp } = useRegister();

  // handle Submit otp
  const handleSubmitOtp = () => {
    handleVerifyOtp();
  };
  return (
    <div className="flex flex-col items-center justify-center gap-8">
      <h1 className="my-4 text-xl font-black text-neutral-500">Verify OTP</h1>
      <p className="text-xs">
        OTP is sent to your {form?.email}. It will expire in...
      </p>

      <form
        onSubmit={handleSubmitOtp}
        className="flex flex-col items-center justify-center gap-4"
      >
        <div className="flex w-full items-baseline justify-between gap-4 rounded-xl bg-neutral-800 p-6">
          <label className="text-[12px] font-bold" htmlFor="otp">
            OTP
          </label>
          <input
            id="otp"
            className="text-small h-12 w-50 rounded border-none px-2 py-1 text-neutral-500 outline-none select-none focus:border-none focus:ring-0 focus:outline-none"
            placeholder="Verify OTP"
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          ></input>
        </div>

        <button
          type="submit"
          className="m-0 my-8 cursor-pointer rounded border-none bg-yellow-500 p-0 px-3 py-2 font-bold text-neutral-900 outline-none hover:bg-yellow-600 focus:outline-none"
        >
          Verify
        </button>
      </form>
    </div>
  );
}

export default Otp;
