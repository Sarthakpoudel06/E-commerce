import React from "react";
import { Link } from "react-router-dom";
import "./ProductCard.css";

const ProductCard = ({ product, onDelete }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <div className="buttons">
        <Link to={`/edit/${product._id}`}>
          <button style={{ backgroundColor: "#ffc107" }}>Edit</button>
        </Link>
        <button
          style={{ backgroundColor: "#dc3545", color: "#fff" }}
          onClick={() => onDelete(product._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
