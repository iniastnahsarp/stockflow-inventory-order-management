
import { useEffect, useState } from "react";
import api from "./services/api";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [orderSubmitting, setOrderSubmitting] = useState(false);

  const [productForm, setProductForm] = useState({
    sku: "",
    name: "",
    description: "",
    price: "",
    quantity: "",
    reorderLevel: "",
  });

  const [orderForm, setOrderForm] = useState({
    customerName: "",
    productId: "",
    quantity: "",
  });

  const loadData = async () => {
    try {
      const [productResponse, orderResponse] = await Promise.all([
        api.get("/products"),
        api.get("/orders"),
      ]);

      setProducts(productResponse.data);
      setOrders(orderResponse.data);
    } catch (error) {
      console.error("Error loading data:", error);
      alert("Unable to connect to backend. Check Spring Boot.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleProductChange = (event) => {
    const { name, value } = event.target;

    setProductForm({
      ...productForm,
      [name]: value,
    });
  };

  const handleProductSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      await api.post("/products", {
        ...productForm,
        price: Number(productForm.price),
        quantity: Number(productForm.quantity),
        reorderLevel: Number(productForm.reorderLevel),
      });

      alert("Product added successfully!");

      setProductForm({
        sku: "",
        name: "",
        description: "",
        price: "",
        quantity: "",
        reorderLevel: "",
      });

      await loadData();
    } catch (error) {
      console.error("Error adding product:", error);
      alert(
        error.response?.data?.message ||
        "Unable to add product. Check the entered details."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleOrderChange = (event) => {
    const { name, value } = event.target;

    setOrderForm({
      ...orderForm,
      [name]: value,
    });
  };

  const handleOrderSubmit = async (event) => {
    event.preventDefault();

    const selectedProduct = products.find(
      (product) => product.id === Number(orderForm.productId)
    );

    if (!selectedProduct) {
      alert("Please select a valid product.");
      return;
    }

    if (Number(orderForm.quantity) > selectedProduct.quantity) {
      alert("Insufficient stock available.");
      return;
    }

    setOrderSubmitting(true);

    try {
      await api.post("/orders", {
        customerName: orderForm.customerName,
        productId: Number(orderForm.productId),
        quantity: Number(orderForm.quantity),
      });

      alert("Order placed successfully!");

      setOrderForm({
        customerName: "",
        productId: "",
        quantity: "",
      });

      await loadData();
    } catch (error) {
      console.error("Error placing order:", error);
      alert(
        error.response?.data?.message ||
        "Unable to place order. Please try again."
      );
    } finally {
      setOrderSubmitting(false);
    }
  };

  const totalProducts = products.length;
  const totalOrders = orders.length;

  const totalStock = products.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  const lowStock = products.filter(
    (product) => product.quantity <= product.reorderLevel
  ).length;

  if (loading) {
    return <h2 className="loading">Loading StockFlow...</h2>;
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>StockFlow</h2>
        <p>Inventory Management</p>

        <nav>
          <a href="#dashboard">Dashboard</a>
          <a href="#products">Products</a>
          <a href="#orders">Orders</a>
        </nav>
      </aside>

      <main className="main-content">
        <header id="dashboard">
          <div>
            <h1>Dashboard</h1>
            <p>Inventory and order overview</p>
          </div>
        </header>

        <section className="stats">
          <div className="stat-card">
            <h3>Total Products</h3>
            <h2>{totalProducts}</h2>
          </div>

          <div className="stat-card">
            <h3>Total Orders</h3>
            <h2>{totalOrders}</h2>
          </div>

          <div className="stat-card">
            <h3>Total Stock</h3>
            <h2>{totalStock}</h2>
          </div>

          <div className="stat-card">
            <h3>Low Stock Products</h3>
            <h2>{lowStock}</h2>
          </div>
        </section>

        <section className="panel">
          <h2>Add New Product</h2>

          <form onSubmit={handleProductSubmit} className="product-form">
            <input
              type="text"
              name="sku"
              placeholder="Product SKU"
              value={productForm.sku}
              onChange={handleProductChange}
              maxLength="50"
              required
            />

            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={productForm.name}
              onChange={handleProductChange}
              maxLength="150"
              required
            />

            <textarea
              name="description"
              placeholder="Product Description"
              value={productForm.description}
              onChange={handleProductChange}
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={productForm.price}
              onChange={handleProductChange}
              min="0"
              step="0.01"
              required
            />

            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={productForm.quantity}
              onChange={handleProductChange}
              min="0"
              step="1"
              required
            />

            <input
              type="number"
              name="reorderLevel"
              placeholder="Reorder Level"
              value={productForm.reorderLevel}
              onChange={handleProductChange}
              min="0"
              step="1"
              required
            />

            <button type="submit" disabled={submitting}>
              {submitting ? "Adding..." : "Add Product"}
            </button>
          </form>
        </section>

        <section id="products" className="panel">
          <h2>Product Inventory</h2>

          <table>
            <thead>
              <tr>
                <th>SKU</th>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Reorder Level</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.sku}</td>
                  <td>{product.name}</td>
                  <td>₹{product.price}</td>
                  <td>{product.quantity}</td>
                  <td>{product.reorderLevel}</td>
                </tr>
              ))}

              {products.length === 0 && (
                <tr>
                  <td colSpan="5">No products available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

        <section className="panel">
          <h2>Create New Order</h2>

          <form onSubmit={handleOrderSubmit} className="product-form">
            <input
              type="text"
              name="customerName"
              placeholder="Customer Name"
              value={orderForm.customerName}
              onChange={handleOrderChange}
              required
            />

            <select
              name="productId"
              value={orderForm.productId}
              onChange={handleOrderChange}
              required
            >
              <option value="">Select Product</option>

              {products.map((product) => (
                <option
                  key={product.id}
                  value={product.id}
                  disabled={product.quantity === 0}
                >
                  {product.name} - Stock: {product.quantity}
                </option>
              ))}
            </select>

            <input
              type="number"
              name="quantity"
              placeholder="Order Quantity"
              value={orderForm.quantity}
              onChange={handleOrderChange}
              min="1"
              step="1"
              required
            />

            <button type="submit" disabled={orderSubmitting}>
              {orderSubmitting ? "Placing Order..." : "Place Order"}
            </button>
          </form>
        </section>

        <section id="orders" className="panel">
          <h2>Recent Orders</h2>

          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product ID</th>
                <th>Quantity</th>
                <th>Total Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.customerName}</td>
                  <td>{order.productId}</td>
                  <td>{order.quantity}</td>
                  <td>₹{order.totalAmount}</td>
                  <td>
                    <span className="status">{order.status}</span>
                  </td>
                </tr>
              ))}

              {orders.length === 0 && (
                <tr>
                  <td colSpan="6">No orders available.</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default App;
