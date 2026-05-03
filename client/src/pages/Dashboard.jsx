import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../configs/api";
import Navbar from "../components/Navbar";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { Loader2, PlusCircle, Trash2, FileText } from "lucide-react";

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const headers = { Authorization: token };

  const fetchResumes = async () => {
    try {
      const { data } = await api.get("/api/users/resumes", { headers });
      setResumes(data.resumes || []);
    } catch (err) {
      toast.error("Failed to load resumes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchResumes();
  }, [user]);

  const createResume = async () => {
    setCreating(true);
    try {
      const { data } = await api.post("/api/resumes/create", { title: "Untitled Resume" }, { headers });
      navigate(`/app/builder/${data.resume._id}`);
    } catch (err) {
      toast.error("Could not create resume");
    } finally {
      setCreating(false);
    }
  };

  const deleteResume = async (id, e) => {
    e.stopPropagation();
    try {
      await api.delete(`/api/resumes/delete/${id}`, { headers });
      setResumes((prev) => prev.filter((r) => r._id !== id));
      toast.success("Resume deleted");
    } catch {
      toast.error("Could not delete resume");
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>My Resumes</h1>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Create and manage your professional resumes</p>
          </div>
          <button
            onClick={createResume}
            disabled={creating}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white text-sm transition-all hover:opacity-90 hover:scale-105 disabled:opacity-70"
            style={{ background: 'linear-gradient(135deg, #4f8fff, #00d4ff)', boxShadow: '0 0 20px rgba(79,143,255,0.3)' }}
          >
            {creating ? <Loader2 size={16} className="animate-spin" /> : <PlusCircle size={16} />}
            New Resume
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="animate-spin" size={32} style={{ color: 'var(--accent-blue)' }} />
          </div>
        ) : resumes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 glass-card rounded-2xl">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: 'rgba(79,143,255,0.1)' }}>
              <FileText size={28} style={{ color: 'var(--accent-blue)' }} />
            </div>
            <h3 className="font-bold text-lg mb-2" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>No resumes yet</h3>
            <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>Create your first resume to get started</p>
            <button onClick={createResume} className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-white text-sm" style={{ background: 'linear-gradient(135deg, #4f8fff, #00d4ff)' }}>
              <PlusCircle size={15} /> Create Resume
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {resumes.map((resume) => (
              <div
                key={resume._id}
                onClick={() => navigate(`/app/builder/${resume._id}`)}
                className="glass-card rounded-2xl p-5 cursor-pointer hover:border-blue-500/30 hover:scale-[1.02] transition-all duration-200 group"
              >
                <div className="w-full h-36 rounded-xl mb-4 flex items-center justify-center" style={{ background: 'rgba(79,143,255,0.06)' }}>
                  <FileText size={36} style={{ color: 'var(--accent-blue)', opacity: 0.4 }} />
                </div>
                <h3 className="font-semibold text-sm truncate mb-1" style={{ fontFamily: 'Syne, sans-serif', color: 'var(--text-primary)' }}>
                  {resume.title || resume.personal_info?.full_name || "Untitled Resume"}
                </h3>
                <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
                  {new Date(resume.updatedAt || resume.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </p>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-xs font-medium" style={{ background: 'rgba(79,143,255,0.15)', color: 'var(--accent-blue)' }}>
                    Edit
                  </button>
                  <button onClick={(e) => deleteResume(resume._id, e)} className="px-3 py-1.5 rounded-lg text-xs" style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}>
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
