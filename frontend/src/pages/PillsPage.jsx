import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

export default function PillsPage() {
  const [pills, setPills] = useState([]);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState(""); 
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      const params = {};
      if (q) params.q = q;
      if (filter) params.prescription = filter;
      
      api.get("/medications", { params })
        .then((res) => setPills(res.data))
        .catch((err) => setError(err.message));
    }, 300);
    return () => clearTimeout(timer);
  }, [q, filter]);

  if (error) return <p style={{ padding: 20, color: "red" }}>Ошибка: {error}</p>;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", overflow: "hidden" }}>
      
      <div style={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center", padding: "20px 25px", boxSizing: "border-box" }}>
        <div style={{ color: "white", fontSize: "20px", fontWeight: "500" }}>Медикаменты</div>
      </div>

      <div style={{ width: "345px", display: "flex", flexDirection: "column", gap: "10px", marginBottom: "15px" }}>
        <div style={{ width: "100%", height: "40px", padding: "0 15px", background: "#F2ECEC", borderRadius: "15px", display: "flex", alignItems: "center", boxSizing: "border-box" }}>
          <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="По названию или веществу" style={{ width: "100%", background: "transparent", border: "none", outline: "none", fontSize: "14px", color: "rgba(123, 120, 120, 0.7)" }} />
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px", marginBottom: "15px" }}>
        <div onClick={() => setFilter("")} style={{ padding: "6px 12px", borderRadius: "45px", border: "1px solid white", color: "white", fontSize: "12px", cursor: "pointer", background: filter === "" ? "rgba(255, 255, 255, 0.2)" : "transparent" }}>Все</div>
        <div onClick={() => setFilter("без рецепта")} style={{ padding: "6px 12px", borderRadius: "45px", border: "1px solid white", color: "white", fontSize: "12px", cursor: "pointer", background: filter === "без рецепта" ? "rgba(255, 255, 255, 0.2)" : "transparent" }}>Без рецепта</div>
        <div onClick={() => setFilter("рецептурный")} style={{ padding: "6px 12px", borderRadius: "45px", border: "1px solid white", color: "white", fontSize: "12px", cursor: "pointer", background: filter === "рецептурный" ? "rgba(255, 255, 255, 0.2)" : "transparent" }}>Рецептурные</div>
      </div>

      <div className="scrollable-list" style={{ width: "calc(100% - 40px)", maxWidth: "350px", padding: "15px", background: "rgba(255, 255, 255, 0.2)", borderRadius: "25px", display: "flex", flexDirection: "column", alignItems: "center", gap: "15px", flex: 1, overflowY: "auto", marginBottom: "90px", boxSizing: "border-box" }}>
        {pills.map((p) => (
          <div key={p.id} style={{ width: "100%", background: "white", borderRadius: "20px", padding: "15px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <div style={{ color: "#5A669E", fontWeight: "bold", fontSize: "16px", marginBottom: "4px" }}>{p.name}</div>
            <div style={{ color: "#4a4a6a", fontSize: "12px", marginBottom: "8px" }}>{p.substance} — {p.description}</div>
            <span style={{ background: p.prescription === "рецептурный" ? "#CC5C5C" : "#6F79A7", color: "white", fontSize: "9px", padding: "3px 8px", borderRadius: "12px" }}>{p.prescription}</span>
          </div>
        ))}
      </div>

      {/* Нижнее меню */}
      <div style={{ position: "absolute", bottom: "20px", left: "50%", transform: "translateX(-50%)", width: "311px", height: "60px", background: "rgba(255, 255, 255, 0.15)", backdropFilter: "blur(10px)", borderRadius: "30px", display: "flex", justifyContent: "space-around", alignItems: "center", padding: "0 40px", border: "1px solid rgba(255, 255, 255, 0.2)", zIndex: 100 }}>
        <div onClick={() => navigate('/menu')} style={{ cursor: "pointer", width: "40px", height: "40px", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ width: "24px", height: "24px", display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gridTemplateRows: "repeat(2, 1fr)", gap: "4px" }}><div style={{ width: "8px", height: "8px", background: "white", borderRadius: "1px" }}></div><div style={{ width: "8px", height: "8px", background: "white", borderRadius: "1px" }}></div><div style={{ width: "8px", height: "8px", background: "white", borderRadius: "1px" }}></div><div style={{ width: "8px", height: "8px", background: "white", borderRadius: "1px" }}></div></div>
        </div>
        <div onClick={() => alert('Избранное')} style={{ cursor: "pointer", width: "40px", height: "40px", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <svg viewBox="0 0 24 24" fill="none" style={{ width: "24px", height: "24px" }}><path d="M20.84 4.61C20.3292 4.099 19.7228 3.69365 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69365 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.57831 8.50903 2.99871 7.05 2.99871C5.59096 2.99871 4.19169 3.57831 3.16 4.61C2.1283 5.64169 1.54871 7.04097 1.54871 8.5C1.54871 9.95903 2.1283 11.3583 3.16 12.39L4.22 13.45L12 21.23L19.78 13.45L20.84 12.39C21.351 11.8792 21.7563 11.2728 22.0329 10.6054C22.3095 9.93789 22.4518 9.22249 22.4518 8.5C22.4518 7.77751 22.3095 7.06211 22.0329 6.39465C21.7563 5.72719 21.351 5.12083 20.84 4.61Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div onClick={() => alert('Профиль')} style={{ cursor: "pointer", width: "40px", height: "40px", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <svg viewBox="0 0 24 24" fill="none" style={{ width: "24px", height: "24px" }}><circle cx="12" cy="8" r="4" stroke="white" strokeWidth="2"/><path d="M5.33788 18.3206C5.99897 15.5269 8.77173 14 11.6426 14H12.3574C15.2283 14 18.001 15.5269 18.6621 18.3206C18.79 18.8611 18.8917 19.4268 18.9489 20.0016C19.0036 20.5512 18.5523 21 18 21H6C5.44772 21 4.99642 20.5512 5.0511 20.0016C5.1083 19.4268 5.20997 18.8611 5.33788 18.3206Z" stroke="white" strokeWidth="2"/></svg>
        </div>
      </div>
    </div>
  );
}
