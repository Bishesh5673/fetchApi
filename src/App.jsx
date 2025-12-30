import React from "react";
import { useState, useEffect } from "react";
import './App.css'

function App() {
  const [product, setProduct] = useState([]);
  const getProduct = async () => {
    let res = await fetch("https://dummyjson.com/products");
    res = await res.json();
    console.log(res.products);
    setProduct(res.products);
  };
  useEffect(() => {
    getProduct();
  }, []);
  // 1. without dependency - runs one time , then runs every time state changes
  // 2. with empty dependency [] - runs only one time
  // 3. with dependency [x,y] - runs one time ,the runs every time either x or y changes

  return (
    <div>
      <h1>Products</h1>
      {product?.length > 0 ? (
        <div className="true">
          {product.map((item) => {
            return (
              <div className="child">
                <img src={item.thumbnail} alt="" />
                <h1>{item.title}</h1>
                <p>Rs.{item.price}</p>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="else">loading.......</div>
      )}
    </div>
  );
}

export default App;
