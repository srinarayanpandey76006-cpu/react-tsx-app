import React, { useState } from "react";

interface Test {
  em: string;
  adrs: string;
  phone: string;
  arr: {
    em: string;
    adrs: string;
    phone: string;
  }[];
}

const Contact = () => {
  const [user, setUser] = useState<Test>({
    em: "",
    adrs: "",
    phone: "",
    arr: [],
  });

  const [load, setLoad] = useState<boolean>(false);

  const valupd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const sbmt = () => {
    if (!user.em && !user.phone && !user.adrs) return;
    const v = { em: user.em, adrs: user.adrs, phone: user.phone };
    setLoad(true);
    setUser({ ...user, arr: [...user.arr, v], em: "", adrs: "", phone: "" });
  };


  const whatsappIcon =
    "data:image/jpeg;base64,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"; 

  return (
    <div
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=1350&q=80")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        padding: "50px",
        color: "white",
      }}
    >
      <h2>Contact Form</h2>
      <div
        style={{
          maxWidth: "400px",
          background: "rgba(0,0,0,0.6)",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        Email:
        <input
          type="text"
          name="em"
          value={user.em}
          onChange={valupd}
          style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
        />
        <br />

        Address:
        <input
          type="text"
          name="adrs"
          value={user.adrs}
          onChange={valupd}
          style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
        />
        <br />

        Phone no:
        <input
          type="number"
          name="phone"
          value={user.phone}
          onChange={valupd}
          style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
        />
        <br />

        <button
          onClick={sbmt}
          style={{ padding: "10px 20px", cursor: "pointer" }}
        >
          Submit
        </button>
      </div>

      <br />
      {load && (
        <ol>
          {user.arr.map((v, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "10px",
              }}
            >
              <span>
                Email: {v.em} | Phone: {v.phone} | Address: {v.adrs}
              </span>
              <img
                src={whatsappIcon}
                alt="WhatsApp"
                style={{ width: "24px", height: "24px", cursor: "pointer" }}
                onClick={() =>
                  window.open(`https://wa.me/${v.phone}`, "_blank")
                }
              />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default Contact;
