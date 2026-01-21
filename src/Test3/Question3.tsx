import React, { useState, useEffect } from "react";
import axios from "axios";
import DataTable from "react-data-table-component";


interface User {
  id: number;
  firstName: string;
  lastName: string;
  address: {
    city: string;
    state: string;
  };
  company: {
    name: string;
    
    title: string;
    address:{
        country:string
    }
  };
}


const Question3 = () => {
  const [info, setInfo] = useState<User[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      axios
        .get("https://dummyjson.com/users")
        .then((res) => {
          setInfo(res.data.users);
        })
        .catch((err) => {
          console.log(err);
        });
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  
  const coldata = [
    {
      name: "Id",
      selector: (row: User) => row.id,
      sortable: true,
      width: "70px",
    },
    {
      name: "Username",
      selector: (row: User) => `${row.firstName} ${row.lastName}`,
      sortable: true,
    },
    {
      name: "City",
      selector: (row: User) => row.address.city,
      sortable: true,
    },
    {
      name: "State",
      selector: (row: User) => row.address.state,
      sortable: true,
    },
    {
      name: "Company Name",
      selector: (row: User) => row.company.name,
      sortable: true,
    },
    {
      name: "Company Country",
      selector: (row: User) => row.company.address.country,
      sortable: true,
    },
    {
      name: "Role",
      selector: (row: User) => row.company.title,
      sortable: true,
    },
  ];
  const showinfo = (e: { selectedRows: User[] }) => {
    console.log(e.selectedRows);
  };

  return (
    <DataTable
      title="User Post Informations"
      data={info}
      columns={coldata}
      pagination
      paginationPerPage={5}
      dense
      highlightOnHover
      responsive
      selectableRows
      onSelectedRowsChange={showinfo}
    />
  );
};

export default Question3;
