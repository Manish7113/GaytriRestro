"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [userData, setUserData] = useState({
    userName: "",
    password: "",
  });

  const handleLogin = () => {
    if (userData.userName.trim() === "admin" && userData.password === "Pass@324") {
      localStorage.setItem("token", "validUser");
      window.location.href = "/dashboard";
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      window.location.href = "/dashboard";
    }
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50">
      <div className="w-[360px] bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-center text-xl font-bold mb-2">
          Shree Gayatri Restaurant
        </h1>
        <p className="text-center text-xs text-gray-500 mb-6">
          Login to continue
        </p>

        <div className="space-y-4">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input
              type="text"
              placeholder="Enter username"
              defaultValue={userData.userName}
              onChange={(e: any) => {
                setUserData({
                  ...userData,
                  userName: e.target.value,
                });
              }}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                defaultValue={userData.password}
                onChange={(e: any) => {
                  setUserData({
                    ...userData,
                    password: e.target.value,
                  });
                }}
                className="w-full border rounded-lg px-3 py-2 text-sm pr-10 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-2.5 text-gray-500"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-orange-400 text-white py-2 rounded-lg text-sm font-semibold hover:bg-orange-500 transition"
            onClick={handleLogin}
          >
            Login
          </button>
        </div>

        <p className="text-center text-[10px] text-gray-400 mt-6">
          © {new Date().getFullYear()} Shree Gayatri Restaurant
        </p>
      </div>
    </div>
  );
}
