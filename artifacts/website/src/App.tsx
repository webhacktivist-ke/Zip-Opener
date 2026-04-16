import { useEffect } from "react";

function App() {
  useEffect(() => {
    const base = import.meta.env.BASE_URL.replace(/\/$/, "");
    window.location.replace(base + "/shop.html");
  }, []);

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", fontFamily: "sans-serif", color: "#555" }}>
      Loading...
    </div>
  );
}

export default App;
