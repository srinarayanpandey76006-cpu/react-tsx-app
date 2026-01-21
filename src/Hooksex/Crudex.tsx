import React, { useState } from "react";

interface Entry {
  nm: string;
  loc: string;
  dp: string;
}

interface Test {
  nm: string;
  loc: string;
  dp: string;
  arr: Entry[];
  editIndex: number | null; 
}

const Crudex = () => {
  const [data, setData] = useState<Test>({
    nm: "",
    loc: "",
    dp: "",
    arr: [],
    editIndex: null,
  });

  
  const valupd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  
  const addOrUpdate = () => {
    const newEntry = { nm: data.nm, loc: data.loc, dp: data.dp };

    
    if (data.editIndex === null) {
      setData({
        ...data,
        arr: [...data.arr, newEntry],
        nm: "",
        loc: "",
        dp: "",
      });
    } else {
     
      const updatedArr = data.arr.map((item, index) =>
        index === data.editIndex ? newEntry : item
      );
      setData({
        ...data,
        arr: updatedArr,
        nm: "",
        loc: "",
        dp: "",
        editIndex: null,
      });
    }
  };

 
  const del = (index: number) => {
    const newArr = data.arr.filter((_, i) => i !== index);
    setData({ ...data, arr: newArr });
  };

  
  const edit = (index: number) => {
    const record = data.arr[index];
    setData({
      ...data,
      nm: record.nm,
      loc: record.loc,
      dp: record.dp,
      editIndex: index,
    });
  };

  return (
    <>
      <h2>CRUD App</h2>

      <label>Enter Name: </label>
      <input
        type="text"
        name="nm"
        value={data.nm}
        onChange={valupd}
        placeholder="Enter Name"
      />
      <br />

      <label>Enter Loc: </label>
      <input
        type="text"
        name="loc"
        value={data.loc}
        onChange={valupd}
        placeholder="Enter Location"
      />
      <br />

      <label>Enter Dept: </label>
      <input
        type="text"
        name="dp"
        value={data.dp}
        onChange={valupd}
        placeholder="Enter Department"
      />
      <br />

      <button onClick={addOrUpdate}>
        {data.editIndex === null ? "Add" : "Update"}
      </button>

      <hr />

      {data.arr.length > 0 ? (
        <table border={1} cellPadding={5}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Loc</th>
              <th>Dept</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.arr.map((v, i) => (
              <tr key={i}>
                <td>{v.nm}</td>
                <td>{v.loc}</td>
                <td>{v.dp}</td>
                <td>
                  <button onClick={() => edit(i)}>Edit</button>{" "}
                  <button onClick={() => del(i)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <h3>No records added yet</h3>
      )}
    </>
  );
};

export default Crudex;
