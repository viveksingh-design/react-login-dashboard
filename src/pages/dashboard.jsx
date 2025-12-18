import React from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { TrustContext } from "../context/trust";

const Dashboard = () => {
  const trust = useContext(TrustContext);
  const navigate = useNavigate();

  const openProductsPage = () => {
    navigate("/products");
  };

  const logoutUser = () => {
    trust.logout();
    navigate("/");
  };

  return (
    <section className="min-h-screen bg-slate-100 flex justify-center items-start p-8">
      <div className="w-full max-w-3xl bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-semibold mb-2">
          Dashboard
        </h2>

        <span className="text-gray-500 block mb-6">
          You are logged in. Choose an action below.
        </span>

        <div className="flex gap-3">
          <button
            onClick={openProductsPage}
            className="px-4 py-2 bg-emerald-500 text-white rounded hover:bg-emerald-600"
          >
            Products
          </button>

          <button
            onClick={logoutUser}
            className="px-4 py-2 bg-rose-500 text-white rounded hover:bg-rose-600"
          >
            Logout
          </button>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
