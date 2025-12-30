import React from "react";
import { useState, useEffect } from "react";

function Recipes() {
  const [recipe, setRecipe] = useState([]);
  const getRecipe = async () => {
    let res = await fetch("https://dummyjson.com/recipes");
    res = await res.json();
    console.log(res.recipes);
    setRecipe(res.recipes);
  };
  useEffect(() => {
    getRecipe();
  }, []);
  return (
    <div>
        <h1>Recipe</h1>
      {recipe?.length > 0 ? (
        <div className="true">
            
          {recipe.map((item) => {
            return (
              <div className="child">
                <img src={item.image} alt="" />
                <h1>{item.name}</h1>
                <h2>{item.cuisine}</h2>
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

export default Recipes;
