import { useEffect, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/api";
const getToken = () => localStorage.getItem("studyToken");
const api = axios.create({ baseURL: API });
api.interceptors.request.use(config => {
  if (getToken()) config.headers.Authorization = `Bearer ${getToken()}`;
  return config;
});

function AuthLayout({ children, title, subtitle }) {
  return <main className="auth-wrap"><section className="auth-card"><div className="brand-mark">✦</div><p className="eyebrow">STUDYBLOOM</p><h1>{title}</h1><p className="muted">{subtitle}</p>{children}</section></main>;
}
function Register() {
  const [form, setForm] = useState({ name:"", email:"", password:"" });
  const [error, setError] = useState(""); const [success, setSuccess] = useState("");
  const nav = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError(""); setSuccess("");
    try { await api.post("/auth/register", form); setSuccess("Account created! You can now log in."); setTimeout(() => nav("/login"), 900); }
    catch (err) { setError(err.response?.data?.message || "Unable to register. Check that the backend is running."); }
  };
  return <AuthLayout title="Create your account" subtitle="A fresh start for a more organised study routine.">
    <form onSubmit={submit} className="form">
      <label>Full name<input name="name" value={form.name} onChange={change} placeholder="Enter your name" required /></label>
      <label>Email address<input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" required /></label>
      <label>Password<input name="password" type="password" minLength="6" value={form.password} onChange={change} placeholder="At least 6 characters" required /></label>
      {error && <p className="message error">{error}</p>}{success && <p className="message success">{success}</p>}
      <button className="btn primary full">Create account</button>
    </form><p className="switch">Already have an account? <Link to="/login">Log in</Link></p>
  </AuthLayout>;
}
function Login({ onLogin }) {
  const [form, setForm] = useState({ email:"", password:"" }); const [error,setError]=useState("");
  const nav=useNavigate(); const change=e=>setForm({...form,[e.target.name]:e.target.value});
  const submit=async e=>{e.preventDefault();setError("");try{const {data}=await api.post("/auth/login",form);localStorage.setItem("studyToken",data.token);localStorage.setItem("studyUser",JSON.stringify(data.user));onLogin(data.user);nav("/dashboard");}catch(err){setError(err.response?.data?.message||"Unable to log in. Check the backend.");}};
  return <AuthLayout title="Welcome back" subtitle="Log in and continue making progress.">
    <form onSubmit={submit} className="form"><label>Email address<input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" required /></label><label>Password<input name="password" type="password" value={form.password} onChange={change} placeholder="Enter your password" required /></label>{error&&<p className="message error">{error}</p>}<button className="btn primary full">Log in</button></form>
    <p className="switch">New to StudyBloom? <Link to="/register">Create an account</Link></p>
  </AuthLayout>;
}
function Shell({ user, onLogout, children }) {
  return <div className="app-shell"><header className="topbar"><Link className="logo" to="/dashboard"><span>✦</span> StudyBloom</Link><nav><NavLink to="/dashboard">Dashboard</NavLink><NavLink to="/add-plan">Add Plan</NavLink><NavLink to="/my-plans">My Plans</NavLink></nav><div className="user-area"><span className="avatar">{user?.name?.[0]?.toUpperCase()||"S"}</span><span>{user?.name}</span><button className="logout" onClick={onLogout}>Log out</button></div></header><main className="content">{children}</main><footer>StudyBloom · Plan a little, achieve a lot.</footer></div>;
}
function Dashboard({ user }) {
  const [plans,setPlans]=useState([]); const [error,setError]=useState("");
  useEffect(()=>{api.get("/plans").then(r=>setPlans(r.data)).catch(()=>setError("Could not load your plans. Please refresh."));},[]);
  const completed=plans.filter(p=>p.status==="Completed").length;
  const upcoming=plans.filter(p=>p.status==="Pending").slice(0,3);
  return <><div className="welcome"><div><p className="eyebrow">YOUR STUDY SPACE</p><h1>Good day, {user?.name?.split(" ")[0]||"Student"} <span>✿</span></h1><p className="muted">Small, consistent steps make a big difference.</p></div><Link className="btn primary" to="/add-plan">＋ Add a study plan</Link></div>
    <div className="stats"><div className="stat"><span>Total study plans</span><strong>{plans.length}</strong><small>All your planned sessions</small></div><div className="stat"><span>Completed</span><strong>{completed}</strong><small>Sessions you finished</small></div><div className="stat"><span>Pending</span><strong>{plans.length-completed}</strong><small>Still to work on</small></div></div>
    <section className="panel"><div className="section-head"><div><h2>Upcoming study plans</h2><p className="muted">Your next steps at a glance.</p></div><Link to="/my-plans">View all →</Link></div>
    {error&&<p className="message error">{error}</p>}{upcoming.length===0?<div className="empty"><div>📚</div><h3>Your study space is ready</h3><p>Add your first study plan to get started.</p><Link to="/add-plan" className="btn primary">Create a plan</Link></div>:upcoming.map(p=><div className="plan-row" key={p._id}><div className="subject-icon">✎</div><div className="plan-info"><strong>{p.topic}</strong><span>{p.subject} · {p.studyDate}</span></div><span className="duration">{p.duration} min</span><span className="pill pending">Pending</span></div>)}</section>
  </>;
}
function AddPlan() {
  const [form,setForm]=useState({subject:"",topic:"",studyDate:new Date().toISOString().slice(0,10),duration:"30",notes:""});
  const [error,setError]=useState(""); const [saved,setSaved]=useState(false); const nav=useNavigate();
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  const submit=async e=>{e.preventDefault();setError("");try{await api.post("/plans",form);setSaved(true);setTimeout(()=>nav("/my-plans"),700);}catch(err){setError(err.response?.data?.message||"Could not save your plan.");}};
  return <div className="form-page"><div className="page-heading"><p className="eyebrow">MAKE A PLAN</p><h1>Add a study plan</h1><p className="muted">Choose what to study and set aside time for it.</p></div><section className="panel"><form className="form grid-form" onSubmit={submit}><label>Subject<input name="subject" value={form.subject} onChange={change} placeholder="e.g. Computer Networks" required /></label><label>Topic<input name="topic" value={form.topic} onChange={change} placeholder="e.g. Network layers" required /></label><label>Study date<input type="date" name="studyDate" value={form.studyDate} onChange={change} required /></label><label>Duration (minutes)<input type="number" min="1" name="duration" value={form.duration} onChange={change} required /></label><label className="wide">Notes (optional)<textarea name="notes" value={form.notes} onChange={change} rows="4" placeholder="What do you want to remember?" /></label>{error&&<p className="message error wide">{error}</p>}{saved&&<p className="message success wide">Study plan saved!</p>}<div className="wide actions"><button className="btn primary">Save study plan</button><button type="button" className="btn light" onClick={()=>nav("/dashboard")}>Cancel</button></div></form></section></div>;
}
function MyPlans() {
  const [plans,setPlans]=useState([]); const [error,setError]=useState("");
  const load=()=>api.get("/plans").then(r=>setPlans(r.data)).catch(()=>setError("Could not load plans."));
  useEffect(()=>{load();},[]);
  const update=async p=>{try{await api.patch(`/plans/${p._id}`,{status:p.status==="Completed"?"Pending":"Completed"});load();}catch{setError("Could not update this plan.");}};
  const remove=async id=>{if(!window.confirm("Delete this study plan?"))return;try{await api.delete(`/plans/${id}`);load();}catch{setError("Could not delete this plan.");}};
  return <><div className="page-heading"><p className="eyebrow">YOUR PROGRESS</p><h1>My study plans</h1><p className="muted">Keep track of every session, one step at a time.</p></div><section className="panel"><div className="section-head"><h2>All sessions <span className="count">{plans.length}</span></h2><Link className="btn primary small" to="/add-plan">＋ Add plan</Link></div>{error&&<p className="message error">{error}</p>}{plans.length===0?<div className="empty"><div>📝</div><h3>No plans yet</h3><p>Your study sessions will appear here.</p><Link className="btn primary" to="/add-plan">Add your first plan</Link></div>:plans.map(p=><div className="plan-row" key={p._id}><div className="subject-icon">✎</div><div className="plan-info"><strong>{p.topic}</strong><span>{p.subject} · {p.studyDate}{p.notes?` · ${p.notes}`:""}</span></div><span className="duration">{p.duration} min</span><button className={`pill ${p.status==="Completed"?"done":"pending"}`} onClick={()=>update(p)}>{p.status}</button><button className="delete" onClick={()=>remove(p._id)} aria-label="Delete plan">×</button></div>)}</section></>;
}
export default function App() {
  const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem("studyUser"))}catch{return null}});
  const logout=()=>{localStorage.removeItem("studyToken");localStorage.removeItem("studyUser");setUser(null);};
  const Private=({children})=>getToken()?<Shell user={user} onLogout={logout}>{children}</Shell>:<Navigate to="/login" replace />;
  return <Routes>
    <Route path="/" element={<Navigate to={getToken()?"/dashboard":"/register"} replace />} />
    <Route path="/register" element={getToken()?<Navigate to="/dashboard" />:<Register />} />
    <Route path="/login" element={getToken()?<Navigate to="/dashboard" />:<Login onLogin={setUser} />} />
    <Route path="/dashboard" element={<Private><Dashboard user={user} /></Private>} />
    <Route path="/add-plan" element={<Private><AddPlan /></Private>} />
    <Route path="/my-plans" element={<Private><MyPlans /></Private>} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
