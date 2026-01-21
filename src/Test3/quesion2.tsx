import React, { useState, useEffect } from "react";
import axios from "axios";

const Question2 = () => {
  const [info, setInfo] = useState<any[]>([]);
  const [load, setLoad] = useState<boolean>(false);

  useEffect(() => {
    setTimeout(() => {
      axios
        .get("https://dummyjson.com/recipes")
        .then((res) => {
          setInfo(res.data.recipes);
          setLoad(true);
        })
        .catch((err) => {
          console.log(err);
        });
    }, 5000);
  }, []);

  return (
    <>
      {load ? (
        info.map((v) => {
          if (v.id % 2 === 0) {
            return (
              <div
                key={v.id}
                style={{
                  border: "1px solid gray",
                  margin: "10px",
                  padding: "10px",
                }}
              >
                <p><b>ID:</b> {v.id}</p>
                <p><b>Name:</b> {v.name}</p>

                <h4>Ingredients:</h4>
                <ol>
                  {v.ingredients.map((value: string, index: number) => (
                    <li key={index}>{value}</li>
                  ))}
                </ol>

                <h4>Instructions:</h4>
                <ul>
                  {v.instructions.map((value2: string, index: number) => (
                    <li key={index}>{value2}</li>
                  ))}
                </ul>

                <h4>Image:</h4>
                <img src={v.image} width="120px" alt={v.name} />
              </div>
            );
          }
          return null;
        })
      ) : (
        <h3>Loading...</h3>
      )}
    </>
  );
};

export default Question2;
