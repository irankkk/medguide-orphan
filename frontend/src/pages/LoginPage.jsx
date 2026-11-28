import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", padding: "20px", boxSizing: "border-box" }}>
      
      {/* Логотип */}
      <div style={{ width: "280px", height: "80px", border: "1px solid rgba(255,255,255,0.5)", borderRadius: "20px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "4px", marginBottom: "60px" }}>
        <div style={{ color: "white", fontSize: "22px", fontWeight: "600" }}>MedGuide</div>
        <div style={{ color: "white", fontSize: "14px", fontWeight: "400" }}>орфанный справочник</div>
      </div>

      {/* Форма */}
      <div style={{ width: "280px", display: "flex", flexDirection: "column", gap: "15px", marginBottom: "40px" }}>
        <div>
          <div style={{ color: "white", fontSize: "14px", marginBottom: "5px" }}>Логин</div>
          <input type="text" placeholder="Введите логин" style={{ width: "100%", height: "45px", background: "transparent", border: "1px solid rgba(255,255,255,0.5)", borderRadius: "15px", padding: "0 15px", color: "white", fontSize: "14px", outline: "none", boxSizing: "border-box" }} />
        </div>
        <div>
          <div style={{ color: "white", fontSize: "14px", marginBottom: "5px" }}>Пароль</div>
          <input type="password" placeholder="Введите пароль" style={{ width: "100%", height: "45px", background: "transparent", border: "1px solid rgba(255,255,255,0.5)", borderRadius: "15px", padding: "0 15px", color: "white", fontSize: "14px", outline: "none", boxSizing: "border-box" }} />
        </div>
      </div>

      {/* Кнопка Войти */}
      <button onClick={() => navigate('/menu')} style={{ width: "140px", height: "45px", background: "white", borderRadius: "25px", border: "none", cursor: "pointer", marginBottom: "20px" }}>
        <span style={{ color: "#6872A3", fontSize: "18px", fontWeight: "600" }}>Войти</span>
      </button>

      {/* Ссылки */}
      <div style={{ display: "flex", justifyContent: "space-between", width: "280px", padding: "0 5px" }}>
        <span onClick={() => alert('Регистрация в разработке')} style={{ color: "rgba(255,255,255,0.7)", fontSize: "12px", cursor: "pointer" }}>Зарегистрироваться</span>
        <span onClick={() => alert('Восстановление пароля в разработке')} style={{ color: "rgba(255,255,255,0.7)", fontSize: "12px", cursor: "pointer" }}>Забыли пароль?</span>
      </div>
    
    </div>
  );
}
