import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TrustContext } from "../context/trust";

function Login() {
  const auth = useContext(TrustContext);
  const navigate = useNavigate();

  function onLoginClick() {
    auth.login();
    navigate("/dashboard");
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-100">
      <div className="bg-white w-[320px] p-5 rounded-lg shadow-md">
        <h1 className="text-xl font-semibold text-center mb-5">
          User Login
        </h1>

        <input
          className="w-full border px-3 py-2 mb-3 rounded"
          placeholder="Enter username"
        />

        <input
          type="password"
          className="w-full border px-3 py-2 mb-4 rounded"
          placeholder="Enter password"
        />

        <button
          onClick={onLoginClick}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
        >
          Sign In
        </button>
      </div>
    </div>
  );
}

export default Login;
