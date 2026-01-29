import { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import LogoutButton from "../components/LogoutButton";

const Menu = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/products");
        setProducts(Array.isArray(res.data) ? res.data : []);
      } catch {
        setError("Backend not reachable");
      }
    };
    fetchProducts();
  }, []);

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((i) => i._id === product._id);

    let updatedCart;
    if (existing) {
      updatedCart = cart.map((i) =>
        i._id === product._id ? { ...i, quantity: i.quantity + 1 } : i,
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <div style={{ background: "#f5f6fa", minHeight: "100vh" }}>
      {/* HEADER */}
      <div
        style={{
          background: "#fff",
          padding: "15px 30px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2>🍽 Menu</h2>

        <div>
          <button
            onClick={() => navigate("/cart")}
            style={{
              marginRight: 15,
              padding: "8px 14px",
              background: "#2c3e50",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            Go to Cart
          </button>

          <LogoutButton />
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ padding: 30 }}>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {products.length === 0 && !error && <p>No products available</p>}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 25,
          }}
        >
          {products.map((p) => (
            <div
              key={p._id}
              style={{
                background: "#fff",
                borderRadius: 12,
                boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                padding: 15,
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 10px 25px rgba(0,0,0,0.15)";
              }}
            >
              <img
                src={p.image}
                alt={p.name}
                style={{
                  width: "100%",
                  height: 140,
                  objectFit: "cover",
                  borderRadius: 10,
                  marginBottom: 10,
                }}
              />

              <h4 style={{ margin: "6px 0" }}>{p.name}</h4>
              <p style={{ margin: "4px 0", fontWeight: "bold" }}>₹{p.price}</p>

              <button
                onClick={() => addToCart(p)}
                style={{
                  marginTop: 10,
                  width: "100%",
                  padding: 9,
                  background: "#e67e22",
                  border: "none",
                  borderRadius: 8,
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;
