import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [hover, setHover] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem("loggedIn", "true");
    navigate("/dashboard");
  };

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "linear-gradient(135deg, #6e8efb, #a777e3)",
      fontFamily: "Poppins, sans-serif",
    },
    card: {
      width: "380px",
      padding: "45px 35px",
      background: "rgba(255,255,255,0.15)",
      backdropFilter: "blur(10px)",
      borderRadius: "20px",
      boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
      textAlign: "center",
      color: "white",
      animation: "slideDown 0.6s ease",
    },
    heading: {
      marginBottom: "25px",
      fontSize: "28px",
      fontWeight: "700",
    },
    inputBox: {
      width: "100%",
      padding: "14px",
      margin: "12px 0",
      borderRadius: "10px",
      border: "none",
      outline: "none",
      fontSize: "16px",
      background: "rgba(255,255,255,0.85)",
      color: "#333",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      transition: "0.3s",
    },
    inputFocus: {
      background: "white",
      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
    },
    button: {
      width: "100%",
      padding: "14px",
      marginTop: "18px",
      background: hover ? "#0d6efd" : "#1e90ff",
      color: "white",
      border: "none",
      fontSize: "18px",
      borderRadius: "12px",
      cursor: "pointer",
      transition: "0.3s",
      boxShadow: hover
        ? "0 8px 18px rgba(0,0,0,0.25)"
        : "0 4px 12px rgba(0,0,0,0.2)",
    },
    link: {
      marginTop: "15px",
      display: "block",
      color: "#fff",
      fontSize: "14px",
      textDecoration: "underline",
      cursor: "pointer",
      opacity: "0.9",
    },
  };

  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={handleLogin}>
        <h2 style={styles.heading}>Welcome Back</h2>

        <input
          type="text"
          placeholder="Enter Username"
          style={styles.inputBox}
          onFocus={(e) => (e.target.style = styles.inputFocus)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          style={styles.inputBox}
          onFocus={(e) => (e.target.style = styles.inputFocus)}
        />

        <button
          type="submit"
          style={styles.button}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          Login
        </button>

        <span style={styles.link}>Forgot Password?</span>
      </form>
    </div>
  );
}

export default Login;
