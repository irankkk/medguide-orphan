import { useNavigate } from "react-router-dom";

export default function Header({ title, showRating }) {
  const navigate = useNavigate();

  return (
    <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 25px", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div onClick={() => navigate(-1)} style={{ cursor: "pointer", width: "15px", height: "26px", position: "relative" }}>
          {/* Стрелка назад */}
          <div style={{ position: "absolute", width: "15px", height: "15px", borderLeft: "3px solid white", borderBottom: "3px solid white", transform: "rotate(45deg)", top: "3px" }}></div>
        </div>
        
        {/* Если это карточка болезни, показываем рейтинг */}
        {showRating ? (
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
            <div style={{ color: "white", fontSize: "13px" }}>4.8 (120 отзывов)</div>
          </div>
        ) : (
          <div style={{ color: "white", fontSize: "13px" }}>{title}</div>
        )}
      </div>

      {/* Иконка "Скачать" (сохранить) */}
      <div onClick={() => alert('Карточка сохранена')} style={{ cursor: "pointer" }}>
        <div style={{ width: "20px", height: "20px", position: "relative" }}>
          <div style={{ position: "absolute", width: "14px", height: "12px", border: "2px solid white", borderTop: "none", borderRadius: "2px", top: "4px", left: "3px" }}></div>
          <div style={{ position: "absolute", width: "2px", height: "8px", background: "white", top: "0", left: "9px" }}></div>
          <div style={{ position: "absolute", width: "0", height: "0", borderLeft: "3px solid transparent", borderRight: "3px solid transparent", borderTop: "4px solid white", top: "8px", left: "8px" }}></div>
        </div>
      </div>
    </div>
  );
}
