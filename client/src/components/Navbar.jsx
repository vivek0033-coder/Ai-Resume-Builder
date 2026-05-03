import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../app/features/authSlice";

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const logoutUser = () => {
    navigate("/");
    dispatch(logout());
  };

  return (
    <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-subtle)' }}>
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-4 py-3.5">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #4f8fff, #00d4ff)' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>
          </div>
          <span className="font-bold text-base text-gradient" style={{ fontFamily: 'Syne, sans-serif' }}>ResumeAI</span>
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <p className="max-sm:hidden" style={{ color: 'var(--text-muted)' }}>
            Hi, <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{user?.name}</span>
          </p>
          <button
            onClick={logoutUser}
            className="px-5 py-1.5 rounded-xl text-sm font-medium transition-all hover:scale-105 glass-card"
            style={{ color: 'var(--text-muted)' }}
          >
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
