import React, { useState } from "react";
import axios from "axios";

const Apiex6 = () => {
  const [info, setInfo] = useState<any>(null);
  const [load, setLoad] = useState<boolean>(false);

  const valupd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInfo({ ...info, [name]: value });
  };

  const updt = () => {
    const uid = info?.uid;
      axios
        .get(`https://dummyjson.com/users/${uid}`)
        .then((res) => {
          setInfo(res.data); 
          setLoad(true);
        })
        .catch((err) => {
            alert("userid is invalid")
  });
    
  };

  return (
    <>
      Enter Userid:
      <input type="text" name="uid" onChange={valupd} />
      <br />
      <button onClick={updt}>Search</button>
      <br />
      {load ? (
        <ol>
          <>
            <li>Id: {info?.id}</li>
            <li>
              Name: {info?.firstName} {info?.lastName}
            </li>
            <li>Email: {info?.email}</li>
          </>
        </ol>
      ) : null}
    </>
  );
};

export default Apiex6;
