import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function MenuPage() {
  const navigate = useNavigate();
  const [showFavorites, setShowFavorites] = useState(true);

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", overflow: "hidden" }}>
      
      {/* Шапка */}
      <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 30px", boxSizing: "border-box" }}>
        <div style={{ width: "28px" }}></div> 
        <div style={{ color: "white", fontSize: "20px", fontWeight: "500" }}>Главная</div>
        <div onClick={() => alert('Уведомления')} style={{ cursor: "pointer" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke="white" strokeWidth="2"/>
            <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" stroke="white" strokeWidth="2"/>
          </svg>
        </div>
      </div>

      {/* Поиск */}
      <div style={{ width: "100%", padding: "0 30px", boxSizing: "border-box", marginBottom: "20px" }}>
        <div onClick={() => navigate('/diseases')} style={{ width: "100%", height: "40px", padding: "0 15px", background: "white", borderRadius: "15px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
          <div style={{ color: "rgba(123, 120, 120, 0.7)", fontSize: "14px" }}>поиск</div>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(123, 120, 120, 0.7)" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
        </div>
      </div>

      {/* Основной контент */}
      <div style={{ width: "100%", flex: 1, overflowY: "auto", padding: "0 30px", paddingBottom: "20px", boxSizing: "border-box" }}>
        
        <div style={{ color: "white", fontSize: "16px", marginBottom: "15px" }}>Основные разделы</div>
        
        {/* Сетка из 3 кнопок */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "25px" }}>
          
          {/* Заболевания */}
          <div onClick={() => navigate('/diseases')} style={{ gridRow: "span 2", background: "#8B92BE", borderRadius: "20px", padding: "20px", display: "flex", flexDirection: "column", justifyContent: "space-between", cursor: "pointer", position: "relative" }}>
            <div style={{ alignSelf: "flex-start" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            </div>
            <div>
              
              <div style={{ color: "white", fontSize: "20px", fontWeight: "500", marginBottom: "6px", lineHeight: "1.1" }}>Заболевания</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "12px" }}>лечение,<br/>диагностика</div>
            </div>
            <div style={{ position: "absolute", top: "20px", right: "20px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{ transform: "rotate(-45deg)" }}><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>

          {/* Медикаменты */}
          <div onClick={() => navigate('/pills')} style={{ background: "#7A88C4", borderRadius: "20px", padding: "15px 20px", display: "flex", flexDirection: "column", justifyContent: "flex-end", cursor: "pointer", height: "125px", position: "relative" }}>
            <div style={{ position: "absolute", top: "15px", left: "20px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
            </div>
            {/* Изменили размер и жирность шрифта */}
            <div style={{ color: "white", fontSize: "18px", fontWeight: "500", lineHeight: "1.1" }}>Медикаменты</div>
            <div style={{ position: "absolute", top: "15px", right: "20px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{ transform: "rotate(-45deg)" }}><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>

          {/* Специалисты */}
          <div onClick={() => navigate('/specialists')} style={{ background: "#9CA5D4", borderRadius: "20px", padding: "15px 20px", display: "flex", flexDirection: "column", justifyContent: "flex-end", cursor: "pointer", height: "125px", position: "relative" }}>
            <div style={{ position: "absolute", top: "15px", left: "20px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            {/* Изменили размер и жирность шрифта */}
            <div style={{ color: "white", fontSize: "18px", fontWeight: "500", lineHeight: "1.1" }}>Специалисты</div>
            <div style={{ position: "absolute", top: "15px", right: "20px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{ transform: "rotate(-45deg)" }}><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>
        </div>

        {/* Блок Избранное (как на фото 1) */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "white", fontSize: "16px", marginBottom: "10px", padding: "0 5px" }}>
          
        </div>
        
        <div style={{ background: "rgba(255, 255, 255, 0.1)", border: "1px solid rgba(255, 255, 255, 0.2)", borderRadius: "20px", padding: "15px", marginBottom: "10px" }}>
          
          {/* Заголовок и стрелочка */}
          <div onClick={() => setShowFavorites(!showFavorites)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
            <div style={{ color: "white", fontSize: "18px", fontWeight: "600" }}>Избранное / 254</div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{ transform: showFavorites ? "rotate(180deg)" : "rotate(0deg)", transition: "0.3s" }}>
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </div>

          {/* Содержимое (появляется при раскрытии) */}
          {showFavorites && (
            <div style={{ marginTop: "15px", background: "white", borderRadius: "15px", padding: "15px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ color: "#5A669E", fontSize: "15px", fontWeight: "600", marginBottom: "4px" }}>Болезнь Фабри</div>
                <div style={{ color: "#8696BB", fontSize: "13px", marginBottom: "3px" }}>Доктор А.Н. Коленикова</div>
                <div style={{ color: "#8696BB", fontSize: "12px" }}>добавлено 10.12.24</div>
              </div>
              <div style={{ width: "30px", height: "30px", borderRadius: "50%", border: "1px solid #8696BB", display: "flex", justifyContent: "center", alignItems: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8696BB" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
              </div>
            </div>
          )}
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


