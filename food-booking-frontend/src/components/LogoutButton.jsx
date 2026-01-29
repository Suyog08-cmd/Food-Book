import { useNavigate } from "react-router-dom";

const LogoutButton = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("cart"); // optional but good
    navigate("/login");
  };

  return (
    <button
      onClick={logout}
      style={{
        background: "red",
        color: "white",
        padding: "8px 12px",
        border: "none",
        cursor: "pointer",
        float: "right",
      }}
    >
      Logout
    </button>
  );
};

export default LogoutButton;
