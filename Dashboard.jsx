import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/");
  };

  const styles = {
    layout: {
      display: "flex",
      height: "100vh",
      background: "#f4f6f8",
    },
    sidebar: {
      width: "250px",
      background: "#222",
      color: "white",
      padding: "30px",
    },
    logoutBtn: {
      marginTop: "20px",
      width: "100%",
      padding: "12px",
      background: "#dc3545",
      border: "none",
      color: "white",
      cursor: "pointer",
      borderRadius: "6px",
      fontSize: "15px",
    },
    content: {
      flex: 1,
      padding: "40px",
    },
    card: {
      background: "white",
      padding: "25px",
      borderRadius: "12px",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      width: "300px",
    },
  };

  return (
    <div style={styles.layout}>
      
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2>Dashboard</h2>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        <h1>Welcome!</h1>
        <p>You are successfully logged in.</p>

        <div style={styles.card}>
          <h3>Profile Summary</h3>
          <p>User is logged in using local authentication.</p>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
