// frontend/src/pages/Home.js
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      fetchProducts(); // refresh list
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Products</h1>
      <Link to="/add">Add New Product</Link>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.length === 0 ? (
          <p>No products available</p>
        ) : (
          products.map((p) => (
            <ProductCard key={p._id} product={p} onDelete={deleteProduct} />
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
