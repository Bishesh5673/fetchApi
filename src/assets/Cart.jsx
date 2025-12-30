import React from 'react'
import { useState, useEffect } from "react";

function Cart() {

    const [cart,setCart]=useState([])
    const getCart = async()=>{
        let res= await fetch('https://dummyjson.com/carts')
        res = await res.json()
        console.log(res.carts)
        setCart(res.carts)
    }
    useEffect(() => {
        getCart();
      }, []);
  return (
    <div>
       <h1>Cart</h1>  
      {cart?.length > 0 ? (
        <div className="true">    
          {cart.map((item) => {
            return (
              <div className="child">
                {
                    item.products.map((i)=>{
                        return (
                            <h1>{i.title}</h1>
                        )
                    })
                }
                <p>Rs.{item.total}</p>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="else">loading.......</div>
      )}
    </div>
  )
}

export default Cart
