import { Lock, Mail, User2Icon } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import api from "../configs/api";
import { login } from "../app/features/authSlice";
import toast from "react-hot-toast";

const Login = () => {
  const query = new URLSearchParams(window.location.search);
  const urlState = query.get("state");
  const [state, setState] = useState(urlState || "login");
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post(`/api/users/${state}`, formData);
      dispatch(login(data));
      localStorage.setItem("token", data.token);
      toast.success(data.message);
    } catch (error) {
      toast(error?.response?.data?.message || error.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex items-center justify-center min-h-screen relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      <div className="absolute top-1/4 left-1/3 w-80 h-80 rounded-full opacity-10 blur-[120px] pointer-events-none" style={{ background: 'var(--accent-blue)' }}></div>
      <div className="absolute bottom-1/4 right-1/3 w-60 h-60 rounded-full opacity-8 blur-[100px] pointer-events-none" style={{ background: 'var(--accent-purple)' }}></div>

      <div className="relative w-full max-w-sm mx-4">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #4f8fff, #00d4ff)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          </div>
          <span className="font-bold text-xl text-gradient" style={{ fontFamily: 'Syne, sans-serif' }}>ResumeAI</span>
        </div>

        <div className="glass-card rounded-2xl p-8">
          <h1 className="text-2xl font-bold mb-1 text-center" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>
            {state === "login" ? "Welcome back" : "Create account"}
          </h1>
          <p className="text-sm text-center mb-8" style={{ color: 'var(--text-muted)' }}>
            {state === "login" ? "Sign in to continue building your resume" : "Start building your dream resume today"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {state !== "login" && (
              <div className="flex items-center gap-3 rounded-xl px-4 py-3" style={{ background: 'rgba(79,143,255,0.06)', border: '1px solid var(--border-subtle)' }}>
                <User2Icon size={16} style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  className="border-none ring-0 bg-transparent text-sm w-full placeholder-slate-500 outline-none p-0"
                  style={{ color: 'var(--text-primary)' }}
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}
            <div className="flex items-center gap-3 rounded-xl px-4 py-3" style={{ background: 'rgba(79,143,255,0.06)', border: '1px solid var(--border-subtle)' }}>
              <Mail size={15} style={{ color: 'var(--text-muted)' }} />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                className="border-none ring-0 bg-transparent text-sm w-full placeholder-slate-500 outline-none p-0"
                style={{ color: 'var(--text-primary)' }}
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="flex items-center gap-3 rounded-xl px-4 py-3" style={{ background: 'rgba(79,143,255,0.06)', border: '1px solid var(--border-subtle)' }}>
              <Lock size={15} style={{ color: 'var(--text-muted)' }} />
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="border-none ring-0 bg-transparent text-sm w-full placeholder-slate-500 outline-none p-0"
                style={{ color: 'var(--text-primary)' }}
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl font-semibold text-white transition-all hover:opacity-90 hover:scale-[1.01] active:scale-95 mt-2"
              style={{ background: 'linear-gradient(135deg, #4f8fff, #00d4ff)', boxShadow: '0 0 20px rgba(79,143,255,0.3)' }}
            >
              {state === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <p
            onClick={() => setState((prev) => (prev === "login" ? "register" : "login"))}
            className="text-sm mt-6 text-center cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            {state === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
            <span className="font-medium hover:opacity-80 transition-opacity" style={{ color: 'var(--accent-blue)' }}>
              {state === "login" ? "Sign up" : "Sign in"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
