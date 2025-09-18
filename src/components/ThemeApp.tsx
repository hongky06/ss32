import React from "react";
import { useDispatch, useSelector } from "react-redux";

export default function ThemeApp() {
  const mode = useSelector((state: any) => state.theme.mode);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch({ type: "toggleTheme" });
  };

  const styles: React.CSSProperties = {
    backgroundColor: mode === "light" ? "#ffffff" : "#222222",
    color: mode === "light" ? "#000000" : "#ffffff",
    minHeight: "100vh",
    padding: "20px",
    transition: "all 0.3s ease",
  };

  return (
    <div style={styles}>
      <h1>Chế độ hiện tại: {mode === "light" ? "Sáng" : "Tối"}</h1>
      <label>
        <input
          type="checkbox"
          checked={mode === "dark"}
          onChange={handleToggle}
        />
        Bật chế độ tối
      </label>

      <p>
        Đây là nội dung trang của bạn. Nền và màu chữ sẽ thay đổi dựa theo chế
        độ.
      </p>
    </div>
  );
}
