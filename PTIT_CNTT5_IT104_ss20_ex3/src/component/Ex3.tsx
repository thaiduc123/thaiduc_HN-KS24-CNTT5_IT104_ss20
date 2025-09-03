import { useEffect } from "react";
function Welcome() {
  useEffect(() => {
    console.log("đã render");
  }, []);
  return (
    <div>
      <h2>Welcome</h2>
    </div>
  );
}

export default Welcome;
