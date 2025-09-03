import { useState, useEffect } from "react";

function PageTitle() {
  const [name, setName] = useState("");
  useEffect(() => {
    if (name) {
      document.title = `Xin chào ${name}`;
    } else {
      document.title = "Welcome";
    }
  }, [name]);

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "whitesmoke",
          width: "600px",
          padding: "8px",
          border: "none",
          boxShadow: "1px 1px 1px rgba(209, 209, 209, 1)",
          borderRadius: "5px",
        }}
      >
        <h2>Chào mừng</h2>
        <input
          type="text"
          placeholder="Nhập tên"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "550px",
            padding: "8px",
            border: "none",
            borderRadius: "5px",
            boxShadow: "1px 1px 1px rgba(166, 166, 166, 1)",
          }}
        />
        <p>Tiêu đề trang sẽ thay đổi</p>
      </div>
    </div>
  );
}

export default PageTitle;
