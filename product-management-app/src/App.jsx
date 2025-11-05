import React, { useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([
    {
      name: "Laptop",
      category: "Gadgets",
      description: "Portable computer",
      specification: "Intel i5, 8GB RAM",
      rating: 4.5,
      price: 12200,
      quantity: 10,
      image:
        "/public/image/laptop.jpg",
    },
    {
      name: "AirFlex Running Shoes",
      category: "Footwear",
      description: "Lightweight running shoes",
      specification: "Comfortable fit",
      rating: 4.2,
      price: 2500,
      quantity: 25,
      image:
        "/public/image/AirFlex Running Shoes.jpg",
    },
    {
      name: "SonicBeats Wireless Headphones",
      category: "Audio",
      description: "High-quality wireless sound",
      specification: "Noise cancelling",
      rating: 4.7,
      price: 520,
      quantity: 20,
      image:
        "/public/image/SonicBeats Wireless Headphones.jpg",
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    category: "",
    description: "",
    specification: "",
    rating: "",
    price: "",
    quantity: "",
    image: "",
  });

  const totalValue = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  const addProduct = () => {
    if (!form.name || !form.price || !form.quantity) {
      alert("Please fill in required fields!");
      return;
    }

    setProducts([...products, { ...form, price: +form.price, quantity: +form.quantity }]);
    setForm({
      name: "",
      category: "",
      description: "",
      specification: "",
      rating: "",
      price: "",
      quantity: "",
      image: "",
    });
  };

  const updateStock = (index, change) => {
    const updated = [...products];
    updated[index].quantity = Math.max(0, updated[index].quantity + change);
    setProducts(updated);
  };

  return (
    <div className="container">
      <nav className="navbar">
        <h2>MOTO ACCESSORIES</h2>
        <div className="nav-buttons">
          <button className="new-item">+ New Item</button>
          <button className="bag">Bag (0)</button>
        </div>
      </nav>

      <div className="content">
        <h3>Add New Product</h3>
        <div className="form">
          {[
            "name",
            "category",
            "description",
            "specification",
            "rating",
            "price",
            "quantity",
            "image",
          ].map((key) => (
            <input
              key={key}
              type={key === "price" || key === "quantity" ? "number" : "text"}
              placeholder={
                key.charAt(0).toUpperCase() + key.slice(1).replace("_", " ")
              }
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            />
          ))}
          <button onClick={addProduct} className="add-product-btn">
            Add Product
          </button>
        </div>

        <h2>Accessories</h2>
        <p className="total-value">Total Value: ₱{totalValue.toLocaleString()}</p>

        <div className="cards">
          {products.map((p, i) => (
            <div key={i} className="card">
              <img src={p.image} alt={p.name} />
              <h4>{p.name}</h4>
              <p>
                ₱{p.price.toLocaleString()} • {p.category}
              </p>
              <p className="stock">Stock: {p.quantity}</p>
              <p>Subtotal: ₱{(p.price * p.quantity).toLocaleString()}</p>
              <div className="buttons">
                <button onClick={() => updateStock(i, 1)}>+Stock</button>
                <button onClick={() => updateStock(i, -1)}>-Stock</button>
                <button className="add-bag">Add to Bag</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
