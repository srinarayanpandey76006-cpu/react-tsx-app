import React,{useState} from "react";
import axios from "axios";

const Apiex1 = () => {
  const [data, setData] = useState<any>(null);

  const callapi = () => {
    axios.get("https://jsonplaceholder.typicode.com/posts/1")
      .then((res) => {
        console.log(res.data);
        console.log(res.data.id);
        console.log(res.data.title);
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <>
      <h3>Api concept</h3>
      <button onClick={callapi}>Api Call</button>

      <ol>
        {data && (
          <>
            <li>ID: {data.id}</li>
            <li>User ID: {data.userId}</li>
            <li>Title: {data.title}</li>
            <li>Body: {data.body}</li>
          </>
        )}
      </ol>
    </>
  );
};

export default Apiex1;
