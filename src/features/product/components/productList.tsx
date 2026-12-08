import type React from "react";
//import { useProducts } from "../hooks/products";
import './ProductList.css';
import { useProductsQuery } from "../services/todoQueries";

export const ProductList: React.FC = () => {
    
    const { 
    data: products = [], 
    isLoading: loading, 
    isError, 
    error 
  } = useProductsQuery();

  if (isError) {
    return <div style={{ color: 'red' }}>Error: {error instanceof Error ? error.message : 'An unknown error occurred'}</div>;
  }

  if (loading) {
    return <div>Loading...</div>;
  }

    return (
        <div className="container">
      <h1>Product List- {products.length}</h1>
      
      <div className="card-grid">
        {products.map((product) => (
          <div key={product.id} className="card">
            <img
              src={product.thumbnailUrl}
              alt={product.title}
              className="card-img"
            />
            <div className="card-body">
              <div className="card-meta">
                Album #{product.albumId} &bull; ID #{product.id}
              </div>
              <h3 className="card-title">{product.title}</h3>
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-btn"
              >
                View Full Image
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
    )
 };