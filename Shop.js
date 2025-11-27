import React, { useRef } from "react";

export default function Shop() {
  const shopRef = useRef(null);

  const scrollToShop = () => {
    shopRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const shoes = [
    {
      id: 1,
      name: "Nike Air Max 270",
      price: "PKR 15,000",
      image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 2,
      name: "Adidas Ultraboost",
      price: "PKR 18,000",
      image: "https://images.pexels.com/photos/19090/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 3,
      name: "Puma RS-X",
      price: "PKR 13,500",
      image: "https://images.pexels.com/photos/3756042/pexels-photo-3756042.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 4,
      name: "Reebok Classic",
      price: "PKR 11,000",
      image: "https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 5,
      name: "Vans Old Skool",
      price: "PKR 9,500",
      image: "https://images.pexels.com/photos/2529149/pexels-photo-2529149.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    
    {
      id: 7,
      name: "Jordan Retro 1",
      price: "PKR 20,000",
      image: "https://images.pexels.com/photos/267294/pexels-photo-267294.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 8,
      name: "Under Armour HOVR",
      price: "PKR 14,000",
      image: "https://images.pexels.com/photos/2529146/pexels-photo-2529146.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 9,
      name: "New Balance 550",
      price: "PKR 12,500",
      image: "https://images.pexels.com/photos/2529150/pexels-photo-2529150.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 10,
      name: "Fila Disruptor",
      price: "PKR 11,500",
      image: "https://images.pexels.com/photos/6311652/pexels-photo-6311652.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 11,
      name: "Asics Gel Kayano",
      price: "PKR 13,000",
      image: "https://images.pexels.com/photos/2529151/pexels-photo-2529151.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      id: 12,
      name: "Skechers Go Walk",
      price: "PKR 10,500",
      image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ];

  return (
    <div style={styles.page}>
      {/* ✅ Navbar */}
      <header style={styles.navbar}>
        <h2 style={styles.logo}>CODDI SHOES</h2>
        <nav style={styles.navLinks}>
          <a href="#home" style={styles.link}>Home</a>
          <a href="#shop" style={styles.link} onClick={scrollToShop}>Shop</a>
          <a href="#contact" style={styles.link}>Contact</a>
        </nav>
      </header>

      {/* ✅ Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroOverlay}>
          <h1 style={styles.heroTitle}>Step Into Comfort</h1>
          <p style={styles.heroText}>Get up to 30% off on all sneakers this week!</p>
          <button style={styles.heroButton} onClick={scrollToShop}>
            Shop Now
          </button>
        </div>
      </section>

      {/* ✅ Product Section */}
      <section id="shop" ref={shopRef} style={styles.shopSection}>
        <h2 style={styles.heading}>Our Latest Collection</h2>
        <div style={styles.grid}>
          {shoes.map((shoe) => (
            <div key={shoe.id} style={styles.card}>
              <img src={shoe.image} alt={shoe.name} style={styles.image} />
              <h3 style={styles.name}>{shoe.name}</h3>
              <p style={styles.price}>{shoe.price}</p>
              <button style={styles.cartBtn}>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* ✅ Footer */}
      <footer style={styles.footer}>
        <p>© 2025 Coddi Shoes — All Rights Reserved</p>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Poppins, sans-serif",
    color: "#333",
    backgroundColor: "#fff",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 60px",
    backgroundColor: "#000",
    color: "#fff",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  logo: { fontSize: "22px", fontWeight: "bold" },
  navLinks: { display: "flex", gap: "25px" },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "16px",
    transition: "color 0.3s",
  },
  hero: {
    height: "85vh",
    backgroundImage:
      "url('https://images.pexels.com/photos/292999/pexels-photo-292999.jpeg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  heroOverlay: {
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: "60px 100px",
    borderRadius: "16px",
    textAlign: "center",
    color: "white",
  },
  heroTitle: { fontSize: "55px", marginBottom: "15px" },
  heroText: { fontSize: "20px", marginBottom: "25px" },
  heroButton: {
    backgroundColor: "#ff4c29",
    color: "#fff",
    border: "none",
    padding: "15px 35px",
    fontSize: "18px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  shopSection: { padding: "80px 40px", backgroundColor: "#f8f8f8" },
  heading: { textAlign: "center", fontSize: "32px", marginBottom: "40px" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "30px",
  },
  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
    padding: "20px",
    transition: "transform 0.3s ease",
  },
  image: {
    width: "100%",
    height: "250px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "10px",
  },
  name: { fontSize: "18px", fontWeight: "bold", marginTop: "10px" },
  price: { color: "#ff4c29", fontSize: "16px", marginTop: "5px" },
  cartBtn: {
    marginTop: "10px",
    padding: "10px 20px",
    backgroundColor: "#000",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px",
  },
  footer: {
    backgroundColor: "#000",
    color: "#fff",
    textAlign: "center",
    padding: "25px 0",
    marginTop: "60px",
  },
};
