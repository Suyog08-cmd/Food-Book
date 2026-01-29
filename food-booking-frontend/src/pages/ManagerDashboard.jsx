import { useEffect, useState } from "react";
import API from "../services/api";
import LogoutButton from "../components/LogoutButton";
import "./ManagerDashboard.css";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ManagerDashboard = () => {
  // PRODUCT STATES
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  // ORDER STATES
  const [orders, setOrders] = useState([]);
  const [todayTotal, setTodayTotal] = useState(0);
  const [chartData, setChartData] = useState([]);
  const [chartMode, setChartMode] = useState("weekly");

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  const fetchProducts = async () => {
    const res = await API.get("/products/all");
    setProducts(res.data || []);
  };

  const fetchOrders = async () => {
    const res = await API.get("/orders");
    const data = res.data || [];
    setOrders(data);

    const today = new Date().toDateString();
    const total = data.reduce((sum, o) => {
      const d = new Date(o.createdAt).toDateString();
      return d === today ? sum + o.totalAmount : sum;
    }, 0);
    setTodayTotal(total);

    // CHART DATA
    const map = {};
    data.forEach((o) => {
      const d = new Date(o.createdAt).toLocaleDateString();
      map[d] = (map[d] || 0) + o.totalAmount;
    });

    const formatted = Object.keys(map).map((d) => ({
      date: d,
      amount: map[d],
    }));

    setChartData(formatted.slice(-7));
  };

  const saveProduct = async () => {
    if (!name || !price) return alert("Name and price required");

    if (editId) {
      await API.put(`/products/${editId}`, { name, price });
    } else {
      await API.post("/products", {
        name,
        price,
        image: "https://via.placeholder.com/150",
      });
    }

    setName("");
    setPrice("");
    setEditId(null);
    fetchProducts();
  };

  const editProduct = (p) => {
    setEditId(p._id);
    setName(p.name);
    setPrice(p.price);
  };

  const toggleProduct = async (id) => {
    await API.put(`/products/toggle/${id}`);
    fetchProducts();
  };

  const completeOrder = async (id) => {
    await API.put(`/orders/complete/${id}`);
    fetchOrders();
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="manager-bg">
      <div className="manager-container">
        {/* HEADER */}
        <div className="manager-header">
          <h2>📊 Manager Dashboard</h2>
          <LogoutButton />
        </div>

        {/* STATS */}
        <div className="stats-grid">
          <div className="stat-card">
            <span>Date</span>
            <strong>{new Date().toDateString()}</strong>
          </div>
          <div className="stat-card highlight">
            <span>Today's Revenue</span>
            <strong>₹{todayTotal}</strong>
          </div>
        </div>

        {/* SALES CHART */}
        <div className="section-card">
          <div className="chart-header">
            <h3>📈 Sales (Last 7 Days)</h3>
            <div className="chart-toggle">
              <button
                className={chartMode === "daily" ? "active" : ""}
                onClick={() => setChartMode("daily")}
              >
                Daily
              </button>
              <button
                className={chartMode === "weekly" ? "active" : ""}
                onClick={() => setChartMode("weekly")}
              >
                Weekly
              </button>
            </div>
          </div>

          {chartData.length === 0 ? (
            <p>No sales data available</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={chartData}>
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#27ae60"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* MENU MANAGEMENT */}
        <div className="section-card">
          <h3>🍽 Menu Management</h3>

          <div className="add-form">
            <input
              placeholder="Item name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
            <button onClick={saveProduct}>{editId ? "Update" : "Add"}</button>
          </div>

          <input
            className="search-input"
            placeholder="Search menu item..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="table">
            <div className="table-head">
              <span>Item</span>
              <span>Status</span>
              <span>Actions</span>
            </div>

            {filteredProducts.map((p) => (
              <div className="table-row" key={p._id}>
                <span>
                  {p.name} — ₹{p.price}
                </span>
                <span className={p.available ? "status-on" : "status-off"}>
                  {p.available ? "Visible" : "Hidden"}
                </span>
                <div className="actions">
                  <button className="edit" onClick={() => editProduct(p)}>
                    Edit
                  </button>
                  <button className="hide" onClick={() => toggleProduct(p._id)}>
                    {p.available ? "Hide" : "Unhide"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ORDERS */}
        <div className="section-card">
          <h3>🧾 Paid Orders</h3>

          {orders.length === 0 && <p>No pending orders</p>}

          {orders.map((order) => (
            <div className="order-card premium" key={order._id}>
              <div className="order-header">
                <div className="order-amount">₹{order.totalAmount}</div>
                <div className="order-date">
                  {new Date(order.createdAt).toLocaleString()}
                </div>
              </div>

              <ul className="order-items">
                {order.items.map((i, idx) => (
                  <li key={idx}>
                    <span className="dot" />
                    {i.name} × {i.quantity}
                  </li>
                ))}
              </ul>

              <button
                className="complete-btn glow"
                onClick={() => completeOrder(order._id)}
              >
                ✓ Mark Completed
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
