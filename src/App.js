import { useState } from "react";

const initialStudents = [
  { id: "S001", name: "Alex Johnson", contact: "alex.j@email.com", phone: "555-0101" },
  { id: "S002", name: "Maria Garcia", contact: "m.garcia@email.com", phone: "555-0102" },
  { id: "S003", name: "James Lee", contact: "j.lee@email.com", phone: "555-0103" },
  { id: "S004", name: "Priya Patel", contact: "p.patel@email.com", phone: "555-0104" },
  { id: "S005", name: "Chris Kim", contact: "c.kim@email.com", phone: "555-0105" },
];

const TEACHER_PIN = "1234";

const today = new Date().toLocaleDateString("en-US", {
  weekday: "long", year: "numeric", month: "long", day: "numeric",
});

const STATUS = { PRESENT: "present", ABSENT: "absent", LATE: "late" };

const STATUS_COLORS = {
  present: { bg: "#d1fae5", text: "#065f46", dot: "#10b981" },
  absent:  { bg: "#fee2e2", text: "#991b1b", dot: "#ef4444" },
  late:    { bg: "#fef3c7", text: "#92400e", dot: "#f59b0b" },
};

const inputStyle = {
  width: "100%", padding: "11px 16px", borderRadius: 12, boxSizing: "border-box",
  border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.06)",
  color: "#f1f5f9", fontSize: 14, outline: "none",
};

export default function AttendanceApp() {
  const [students, setStudents] = useState(
    initialStudents.map((s) => ({ ...s, status: null, selfMarked: false }))
  );
  const [view, setView] = useState("home");
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState(false);
  const [showPin, setShowPin] = useState(false);

  const stats = {
    present:  students.filter((s) => s.status === STATUS.PRESENT).length,
    absent:   students.filter((s) => s.status === STATUS.ABSENT).length,
    late:     students.filter((s) => s.status === STATUS.LATE).length,
    unmarked: students.filter((s) => !s.status).length,
    self:     students.filter((s) => s.selfMarked).length,
  };

  const enterTeacher = () => {
    if (pin === TEACHER_PIN) { setView("teacher"); setPin(""); setPinError(false); setShowPin(false); }
    else setPinError(true);
  };

  if (view === "student") return <StudentView students={students} setStudents={setStudents} setView={setView} />;
  if (view === "teacher") return <TeacherView students={students} setStudents={setStudents} setView={setView} stats={stats} />;

  // HOME
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)", fontFamily: "'Georgia', serif", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ maxWidth: 460, width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontSize: 52, marginBottom: 10 }}>📋</div>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, color: "#f8fafc", letterSpacing: "-0.5px" }}>Room Attendance</h1>
          <p style={{ margin: "6px 0 0", color: "#64748b", fontSize: 14 }}>{today}</p>
        </div>

        {/* Live stats */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 32 }}>
          {[
            { label: "Present", count: stats.present, color: "#10b981" },
            { label: "Late",    count: stats.late,    color: "#f59b0b" },
            { label: "Absent",  count: stats.absent,  color: "#ef4444" },
            { label: "Pending", count: stats.unmarked, color: "#64748b" },
          ].map((s) => (
            <div key={s.label} style={{ flex: 1, background: "rgba(255,255,255,0.04)", border: `1px solid ${s.color}33`, borderRadius: 12, padding: "10px 6px", textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.count}</div>
              <div style={{ fontSize: 11, color: "#475569" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Student */}
          <button onClick={() => setView("student")} style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 18, padding: "22px 24px", cursor: "pointer", textAlign: "left" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 32 }}>🎒</span>
              <div>
                <div style={{ color: "#6ee7b7", fontWeight: 700, fontSize: 17 }}>I'm a Student</div>
                <div style={{ color: "#475569", fontSize: 13, marginTop: 3 }}>Mark your own attendance — present, late, or absent</div>
              </div>
            </div>
          </button>

          {/* Teacher */}
          <div style={{ background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 18, padding: "22px 24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: showPin ? 16 : 0 }}>
              <span style={{ fontSize: 32 }}>🏫</span>
              <div style={{ flex: 1 }}>
                <div style={{ color: "#a5b4fc", fontWeight: 700, fontSize: 17 }}>I'm a Teacher</div>
                <div style={{ color: "#475569", fontSize: 13, marginTop: 3 }}>Manage the full class roster &amp; attendance</div>
              </div>
              <button onClick={() => { setShowPin(!showPin); setPinError(false); }} style={{ background: "#6366f1", color: "white", border: "none", borderRadius: 10, padding: "8px 16px", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                {showPin ? "Cancel" : "Enter"}
              </button>
            </div>
            {showPin && (
              <div>
                <div style={{ display: "flex", gap: 8 }}>
                  <input type="password" value={pin} onChange={(e) => { setPin(e.target.value); setPinError(false); }} onKeyDown={(e) => e.key === "Enter" && enterTeacher()} placeholder="Enter PIN (default: 1234)" style={{ ...inputStyle, flex: 1 }} autoFocus />
                  <button onClick={enterTeacher} style={{ background: "#6366f1", color: "white", border: "none", borderRadius: 12, padding: "11px 18px", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Go</button>
                </div>
                {pinError && <p style={{ color: "#f87171", fontSize: 13, margin: "8px 0 0" }}>Incorrect PIN. Try again.</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Student Self-Check-In ──────────────────────────────────────────────────
function StudentView({ students, setStudents, setView }) {
  const [step, setStep] = useState("find");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [chosenStatus, setChosenStatus] = useState(null);

  const matches = query.length > 1
    ? students.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()) || s.id.toLowerCase().includes(query.toLowerCase()))
    : [];

  const selectStudent = (s) => { setSelected(s); setQuery(s.name); setStep("confirm"); };

  const submitSelf = () => {
    if (!chosenStatus) return;
    setStudents((prev) => prev.map((s) => s.id === selected.id ? { ...s, status: chosenStatus, selfMarked: true } : s));
    setStep("done");
  };

  const reset = () => { setStep("find"); setQuery(""); setSelected(null); setChosenStatus(null); };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #064e3b 100%)", fontFamily: "'Georgia', serif", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ maxWidth: 440, width: "100%" }}>
        <button onClick={() => setView("home")} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 13, marginBottom: 20, padding: 0 }}>← Back</button>

        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 20, padding: 32 }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ fontSize: 40, marginBottom: 8 }}>🎒</div>
            <h2 style={{ margin: 0, color: "#f8fafc", fontSize: 22, fontWeight: 700 }}>Student Check-In</h2>
            <p style={{ margin: "6px 0 0", color: "#64748b", fontSize: 13 }}>{today}</p>
          </div>

          {step === "find" && (
            <div>
              <label style={{ color: "#94a3b8", fontSize: 13, marginBottom: 8, display: "block" }}>Search your name or student ID</label>
              <input value={query} onChange={(e) => { setQuery(e.target.value); setStep("find"); setSelected(null); }} placeholder="e.g. Alex or S001" style={inputStyle} autoFocus />
              {matches.length > 0 && (
                <div style={{ marginTop: 8, borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)" }}>
                  {matches.map((s) => (
                    <button key={s.id} onClick={() => selectStudent(s)} style={{ width: "100%", textAlign: "left", padding: "12px 16px", background: "rgba(255,255,255,0.04)", border: "none", borderBottom: "1px solid rgba(255,255,255,0.06)", color: "#f1f5f9", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{s.name}</div>
                        <div style={{ color: "#64748b", fontSize: 12 }}>{s.id}</div>
                      </div>
                      {s.status && <span style={{ background: STATUS_COLORS[s.status].bg, color: STATUS_COLORS[s.status].text, borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 600, textTransform: "capitalize" }}>{s.status}</span>}
                    </button>
                  ))}
                </div>
              )}
              {query.length > 1 && matches.length === 0 && <p style={{ color: "#ef4444", fontSize: 13, marginTop: 8 }}>No student found. Ask your teacher to add you.</p>}
            </div>
          )}

          {step === "confirm" && selected && (
            <div>
              <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 14, padding: "16px 20px", marginBottom: 24, display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 46, height: 46, borderRadius: "50%", background: "linear-gradient(135deg, #10b981, #059669)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 18 }}>
                  {selected.name.charAt(0)}
                </div>
                <div>
                  <div style={{ color: "#f1f5f9", fontWeight: 600, fontSize: 15 }}>{selected.name}</div>
                  <div style={{ color: "#64748b", fontSize: 12 }}>{selected.id} · {selected.contact}</div>
                </div>
              </div>

              {selected.status ? (
                <div style={{ textAlign: "center" }}>
                  <div style={{ background: STATUS_COLORS[selected.status].bg, color: STATUS_COLORS[selected.status].text, borderRadius: 14, padding: "14px 20px", fontWeight: 600, fontSize: 15, marginBottom: 16 }}>
                    You're already marked as <span style={{ textTransform: "capitalize" }}>{selected.status}</span>
                  </div>
                  <button onClick={reset} style={{ background: "transparent", color: "#64748b", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "9px 18px", cursor: "pointer", fontSize: 13 }}>Search again</button>
                </div>
              ) : (
                <div>
                  <p style={{ color: "#94a3b8", fontSize: 14, marginBottom: 14, textAlign: "center" }}>How are you attending today?</p>
                  <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
                    {[
                      { s: STATUS.PRESENT, label: "✓ Present", color: "#10b981", bg: "rgba(16,185,129,0.15)", border: "rgba(16,185,129,0.4)" },
                      { s: STATUS.LATE,    label: "⏰ Late",    color: "#f59b0b", bg: "rgba(245,158,11,0.15)", border: "rgba(245,158,11,0.4)" },
                      { s: STATUS.ABSENT,  label: "✗ Absent",  color: "#ef4444", bg: "rgba(239,68,68,0.15)",  border: "rgba(239,68,68,0.4)" },
                    ].map(({ s, label, color, bg, border }) => (
                      <button key={s} onClick={() => setChosenStatus(s)} style={{ flex: 1, padding: "14px 8px", borderRadius: 14, border: "2px solid", borderColor: chosenStatus === s ? color : border, background: chosenStatus === s ? bg : "rgba(255,255,255,0.04)", color: chosenStatus === s ? color : "#64748b", fontWeight: 600, fontSize: 13, cursor: "pointer", transition: "all 0.15s" }}>{label}</button>
                    ))}
                  </div>
                  <button onClick={submitSelf} disabled={!chosenStatus} style={{ width: "100%", padding: "13px", borderRadius: 14, border: "none", background: chosenStatus ? "linear-gradient(135deg, #10b981, #059669)" : "rgba(255,255,255,0.06)", color: chosenStatus ? "white" : "#475569", fontWeight: 700, fontSize: 15, cursor: chosenStatus ? "pointer" : "not-allowed", transition: "all 0.2s" }}>
                    Confirm Attendance
                  </button>
                  <button onClick={reset} style={{ width: "100%", marginTop: 10, background: "none", border: "none", color: "#475569", fontSize: 13, cursor: "pointer" }}>Not you? Search again</button>
                </div>
              )}
            </div>
          )}

          {step === "done" && (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>
                {chosenStatus === STATUS.PRESENT ? "🎉" : chosenStatus === STATUS.LATE ? "⏰" : "📝"}
              </div>
              <h3 style={{ color: "#f8fafc", margin: "0 0 8px", fontSize: 20 }}>Attendance Recorded!</h3>
              <p style={{ color: "#64748b", fontSize: 14, margin: "0 0 24px" }}>
                <strong style={{ color: "#f1f5f9" }}>{selected.name}</strong> marked as{" "}
                <span style={{ color: STATUS_COLORS[chosenStatus].dot, textTransform: "capitalize", fontWeight: 600 }}>{chosenStatus}</span>
              </p>
              <button onClick={reset} style={{ background: "rgba(255,255,255,0.08)", color: "#94a3b8", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "10px 24px", cursor: "pointer", fontSize: 14, marginRight: 10 }}>Another Student</button>
              <button onClick={() => setView("home")} style={{ background: "linear-gradient(135deg, #10b981, #059669)", color: "white", border: "none", borderRadius: 12, padding: "10px 24px", cursor: "pointer", fontWeight: 600, fontSize: 14 }}>Done</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Teacher Dashboard ──────────────────────────────────────────────────────
function TeacherView({ students, setStudents, setView, stats }) {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [newStudent, setNewStudent] = useState({ name: "", id: "", contact: "", phone: "" });
  const [showAdd, setShowAdd] = useState(false);
  const [saved, setSaved] = useState(false);

  const mark = (id, status) =>
    setStudents((prev) => prev.map((s) => s.id === id ? { ...s, status: s.status === status ? null : status, selfMarked: false } : s));

  const addStudent = () => {
    if (!newStudent.name || !newStudent.id) return;
    setStudents((prev) => [...prev, { ...newStudent, status: null, selfMarked: false }]);
    setNewStudent({ name: "", id: "", contact: "", phone: "" });
    setShowAdd(false);
  };

  const removeStudent = (id) => setStudents((prev) => prev.filter((s) => s.id !== id));

  const filtered = students.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase());
    const matchFilter = activeFilter === "all" || s.status === activeFilter || (activeFilter === "unmarked" && !s.status) || (activeFilter === "self" && s.selfMarked);
    return matchSearch && matchFilter;
  });

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)", fontFamily: "'Georgia', serif", padding: "24px 16px" }}>
      <div style={{ maxWidth: 780, margin: "0 auto" }}>

        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: "24px 28px", marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 24 }}>🏫</span>
                <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#f8fafc" }}>Teacher Dashboard</h1>
              </div>
              <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 13 }}>{today}</p>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {saved && <div style={{ background: "#d1fae5", color: "#065f46", borderRadius: 10, padding: "7px 14px", fontWeight: 600, fontSize: 13 }}>✓ Saved</div>}
              <button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2500); }} style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)", color: "white", border: "none", borderRadius: 12, padding: "9px 18px", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>Save</button>
              <button onClick={() => setView("home")} style={{ background: "rgba(255,255,255,0.06)", color: "#94a3b8", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "9px 14px", fontSize: 13, cursor: "pointer" }}>← Exit</button>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 20, flexWrap: "wrap" }}>
            {[
              { label: "Present",     count: stats.present,  color: "#10b981", bg: "rgba(16,185,129,0.12)" },
              { label: "Absent",      count: stats.absent,   color: "#ef4444", bg: "rgba(239,68,68,0.12)" },
              { label: "Late",        count: stats.late,     color: "#f59b0b", bg: "rgba(245,158,11,0.12)" },
              { label: "Unmarked",    count: stats.unmarked, color: "#94a3b8", bg: "rgba(148,163,184,0.12)" },
              { label: "Self-Marked", count: stats.self,     color: "#818cf8", bg: "rgba(129,140,248,0.12)" },
            ].map((stat) => (
              <div key={stat.label} style={{ flex: "1 1 70px", background: stat.bg, borderRadius: 12, padding: "10px 12px", textAlign: "center", border: `1px solid ${stat.color}33` }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: stat.color }}>{stat.count}</div>
                <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 1 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍 Search name or ID..." style={{ ...inputStyle, flex: 1, minWidth: 180 }} />
          <button onClick={() => setShowAdd(!showAdd)} style={{ background: "#6366f1", color: "white", border: "none", borderRadius: 12, padding: "11px 18px", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>+ Add</button>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
          {["all", "present", "absent", "late", "unmarked", "self"].map((f) => (
            <button key={f} onClick={() => setActiveFilter(f)} style={{ padding: "5px 13px", borderRadius: 20, border: "1px solid", borderColor: activeFilter === f ? "#6366f1" : "rgba(255,255,255,0.12)", background: activeFilter === f ? "#6366f1" : "trans