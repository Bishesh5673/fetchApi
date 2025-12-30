import React from 'react'
import { useState, useEffect } from "react";

function Quotes() {
    const [quote, setQuote] = useState([]);
          const getQuote = async () => {
            let res = await fetch("https://dummyjson.com/quotes");
            res = await res.json();
            console.log(res.quotes);
            setQuote(res.quotes);
          };
          useEffect(() => {
            getQuote();
          }, []);
  return (
    <div>
       <h1>Quotes</h1>
      {quote?.length > 0 ? (
        <div className="true">
            
          {quote.map((item) => {
            return (
              <div className="child">
                <h2>{item.quote}</h2>
                <h2>-{item.author}</h2>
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

export default Quotes
