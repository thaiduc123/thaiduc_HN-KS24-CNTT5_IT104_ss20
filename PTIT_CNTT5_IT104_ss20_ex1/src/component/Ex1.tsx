import { useState } from "react";

function Input() {
  const [text, setText] = useState("");
  const [error, setError] = useState(false);
  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);
    if (value.length > 5) {
      setError(true);
    } else {
      setError(false);
    }
  };
  return (
    <div
      style={{
        display: "flex",
        height: "100%",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h2>Kiểm tra chuỗi nhập vào</h2>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        style={{ width: "300px", padding: "10px", borderRadius:"5px", border:"2px solid whitesmoke" }}
      />
      {error && (
        <p
          style={{
            backgroundColor: "rgba(255, 235, 235, 1)",
            width: "308px",
            padding: "8px",
            border:"2px solid red",
            borderRadius:"5px",
            color:"red",
            textAlign:"center"
          }}
        >
          Chuỗi nhập vào dài hơn 5 ký tự
        </p>
      )}
    </div>
  );
}

export default Input;
