import { useState } from "react";

function Ex2() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submit, setSubmit] = useState(false);
  const handleSubmit = (i) => {
    i.preventDefault();
    setSubmit(true);
  };
  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Thông tin người dùng</h2>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          value={name}
          onChange={(i) => {
            setName(i.target.value);
            setSubmit(false);
          }}
          placeholder="Nhập tên"
          style={{
            width: "300px",
            padding: "8px",
            marginBottom: "20px",
            border: "2px solid whitesmoke",
            borderRadius: "5px",
          }}
        />
        <input
          type="email"
          value={email}
          onChange={(i) => {
            setEmail(i.target.value);
            setSubmit(false);
          }}
          placeholder="Nhập email"
          style={{
            width: "300px",
            padding: "8px",
            marginBottom: "20px",
            border: "2px solid whitesmoke",
            borderRadius: "5px",
          }}
        />
        <button
          style={{
            width: "70px",
            padding: "8px",
            border: "none",
            borderRadius: "5px",
            backgroundColor: "lime",
          }}
        >
          Gửi
        </button>
      </form>
      {submit && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <p>Tên: {name}</p>
          <p>Email: {email}</p>
        </div>
      )}
    </div>
  );
}

export default Ex2;
