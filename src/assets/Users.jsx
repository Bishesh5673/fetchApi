import React from 'react'
import { useState, useEffect } from "react";

function Users() {
    const [user, setUser] = useState([]);
      const getUser = async () => {
        let res = await fetch("https://dummyjson.com/users");
        res = await res.json();
        console.log(res.users);
        setUser(res.users);
      };
      useEffect(() => {
        getUser();
      }, []);
  return (
    <div>
       <h1>Users</h1>
      {user?.length > 0 ? (
        <div className="true">
            
          {user.map((item) => {
            return (
              <div className="child">
                <img src={item.image} alt="" />
                <h1>{item.firstName} {item.lastName}</h1>
                <h2>{item.university}</h2>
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

export default Users
