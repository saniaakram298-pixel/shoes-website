import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const handleShopClick = () => {
    navigate("/shop"); // 👈 yahan redirect hoga shop page par
  };

  return (
    <div style={styles.container}>
      <img
        src="/logo.png"
        alt="Elegant Footwear"
        style={styles.logo}
      />
      <h1>Welcome to Elegant Footwear</h1>
      <p>Discover the perfect pair for every occasion.</p>
      <button onClick={handleShopClick} style={styles.button}>
        Shop Now
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    paddingTop: "80px",
  },
  logo: {
    width: "60px",
    marginBottom: "20px",
  },
  button: {
    backgroundColor: "#ff7373",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Home;
