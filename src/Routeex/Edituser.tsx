import React, { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"

const Edituser = () => {
  const { username, useremail, userdept } = useParams();

  const [data, setData] = useState({
    nm1: username || "",
    em1: useremail || "",
    dp1: userdept || ""
  });

  const valupd1 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const nav = useNavigate();

  const updtvalue = () => {
    nav(`/profile/${data.nm1}/${data.em1}/${data.dp1}`);
  };

  return (
    <>
      Name: <input type="text" name="nm1" value={data.nm1} onChange={valupd1} />
      <br />
      Email: <input type="text" name="em1" value={data.em1} onChange={valupd1} />
      <br />
      Dept: <input type="text" name="dp1" value={data.dp1} onChange={valupd1} />
      <br />
      <button onClick={updtvalue}>Edit</button>
    </>
  );
};

export default Edituser;
