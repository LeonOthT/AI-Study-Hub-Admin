"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import api from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post("/account/login", {
        email,
        password,
      });

      const data = res.data.data;

      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("user", JSON.stringify(data.user));

      toast.success("Login Success");

      router.replace("/admin");
    } catch (err: any) {
      toast.error(
        err?.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-100">

      <form
        onSubmit={handleLogin}
        className="bg-white rounded-xl shadow-xl w-[420px] p-8 space-y-5"
      >
        <h1 className="text-3xl font-bold text-center">
          AI Study Hub
        </h1>

        <p className="text-center text-slate-500">
          Admin Login
        </p>

        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded-lg p-3"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <div className="relative">

          <input
            type={showPassword?"text":"password"}
            placeholder="Password"
            className="w-full border rounded-lg p-3 pr-12"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={()=>setShowPassword(!showPassword)}
            className="absolute right-4 top-3"
          >
            {showPassword?<EyeOff size={20}/>:<Eye size={20}/>}
          </button>

        </div>

        <button
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-3"
        >
          {loading?"Signing in...":"Login"}
        </button>

      </form>

    </div>
  );
}