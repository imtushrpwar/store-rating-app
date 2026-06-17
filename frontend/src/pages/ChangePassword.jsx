import { useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function ChangePassword() {

  const [oldPassword, setOldPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    try {

      const res =
        await api.put(
          "/auth/change-password",
          {
            oldPassword,
            newPassword,
          }
        );

      setMessage(
        res.data.message
      );

      setOldPassword("");
      setNewPassword("");

    } catch (error) {

      setError(
        error.response?.data?.message ||
          "Failed to update password"
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 flex justify-center items-center">

        <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

          <h1 className="text-2xl font-bold mb-6">
            Change Password
          </h1>

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
              {error}
            </div>
          )}

          {message && (
            <div className="bg-green-100 text-green-700 p-3 rounded mb-4">
              {message}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >

            <input
              type="password"
              placeholder="Old Password"
              value={oldPassword}
              onChange={(e) =>
                setOldPassword(
                  e.target.value
                )
              }
              className="w-full border rounded-lg px-3 py-2"
            />

            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) =>
                setNewPassword(
                  e.target.value
                )
              }
              className="w-full border rounded-lg px-3 py-2"
            />

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Update Password
            </button>

          </form>

        </div>

      </div>
    </>
  );
}

export default ChangePassword;