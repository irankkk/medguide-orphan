import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

export default function DiseaseDetailPage() {
  const { id } = useParams();
  const [disease, setDisease] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/diseases/${id}`)
      .then((res) => setDisease(res.data))
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) return <p style={{ padding: 20, color: "red" }}>Ошибка: {error}</p>;
  if (!disease) return <p style={{ padding: 20, color: "white" }}>Загрузка...</p>;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", paddingBottom: "90px", boxSizing: "border-box", overflowY: "auto" }}>
      
      {/* Верхняя панель */}
      <Header showRating={true} />

      {/* Сама карточка */}
      <div className="detail-card-scroll" style={{ flex: 1 }}>
        <div className="detail-title">{disease.name}</div>
        <div className="detail-subtitle">МКБ-10: {disease.icd} | Распространенность: {disease.prevalence}</div>
        
        <div className="detail-section">
          <span className="detail-section-title">Описание</span><br />{disease.description}
        </div>
        <div className="detail-section">
          <span className="detail-section-title">Симптомы</span><br />{disease.symptoms}
        </div>
        <div className="detail-section">
          <span className="detail-section-title">Диагностика</span><br />{disease.diagnosis}
        </div>
        <div className="detail-section">
          <span className="detail-section-title">Лечение</span><br />{disease.treatment}
        </div>
        <div className="detail-section">
          <span className="detail-section-title">Маршрутизация</span><br />{disease.specialists_text}
        </div>
        
        {disease.medications && disease.medications.length > 0 && (
          <div className="detail-section">
            <span className="detail-section-title">Препараты для лечения</span>
            {disease.medications.map(med => (
              <div key={med.id}>• {med.name} ({med.substance})</div>
            ))}
          </div>
        )}

        <div className="detail-section">
          <span className="detail-section-title">Лечащий врач</span><br />{disease.doctor}
        </div>

        {/* Кнопка связаться с врачом */}
        <div className="contact-button" style={{ marginTop: "10px", padding: "14px", background: "#5A669E", borderRadius: "25px", textAlign: "center", cursor: "pointer" }} onClick={() => alert("Связаться с врачом")}>
          <span style={{ color: "white", fontWeight: "600" }}>Связаться с врачом</span>
        </div>
      </div>
            {/* Нижнее меню */}
      <div className="bottom-nav" style={{ position: "absolute", bottom: "20px", left: "50%", transform: "translateX(-50%)", width: "311px", height: "60px", background: "rgba(255, 255, 255, 0.15)", backdropFilter: "blur(10px)", borderRadius: "30px", display: "flex", justifyContent: "space-around", alignItems: "center", padding: "0 40px", border: "1px solid rgba(255, 255, 255, 0.2)", zIndex: 100 }}>
        <div onClick={() => navigate('/menu')} style={{ cursor: "pointer", width: "40px", height: "40px", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ width: "24px", height: "24px", display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gridTemplateRows: "repeat(2, 1fr)", gap: "4px" }}>
            <div style={{ width: "8px", height: "8px", background: "white", borderRadius: "1px" }}></div>
            <div style={{ width: "8px", height: "8px", background: "white", borderRadius: "1px" }}></div>
            <div style={{ width: "8px", height: "8px", background: "white", borderRadius: "1px" }}></div>
            <div style={{ width: "8px", height: "8px", background: "white", borderRadius: "1px" }}></div>
          </div>
        </div>
        <div onClick={() => alert('Избранное')} style={{ cursor: "pointer", width: "40px", height: "40px", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <svg viewBox="0 0 24 24" fill="none" style={{ width: "24px", height: "24px" }}>
            <path d="M20.84 4.61C20.3292 4.099 19.7228 3.69365 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69365 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.57831 8.50903 2.99871 7.05 2.99871C5.59096 2.99871 4.19169 3.57831 3.16 4.61C2.1283 5.64169 1.54871 7.04097 1.54871 8.5C1.54871 9.95903 2.1283 11.3583 3.16 12.39L4.22 13.45L12 21.23L19.78 13.45L20.84 12.39C21.351 11.8792 21.7563 11.2728 22.0329 10.6054C22.3095 9.93789 22.4518 9.22249 22.4518 8.5C22.4518 7.77751 22.3095 7.06211 22.0329 6.39465C21.7563 5.72719 21.351 5.12083 20.84 4.61Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div onClick={() => alert('Профиль')} style={{ cursor: "pointer", width: "40px", height: "40px", display: "flex", justifyContent: "center", alignItems: "center" }}>
          <svg viewBox="0 0 24 24" fill="none" style={{ width: "24px", height: "24px" }}>
            <circle cx="12" cy="8" r="4" stroke="white" strokeWidth="2"/>
            <path d="M5.33788 18.3206C5.99897 15.5269 8.77173 14 11.6426 14H12.3574C15.2283 14 18.001 15.5269 18.6621 18.3206C18.79 18.8611 18.8917 19.4268 18.9489 20.0016C19.0036 20.5512 18.5523 21 18 21H6C5.44772 21 4.99642 20.5512 5.0511 20.0016C5.1083 19.4268 5.20997 18.8611 5.33788 18.3206Z" stroke="white" strokeWidth="2"/>
          </svg>
        </div>
      </div>
    </div>
  );
}
