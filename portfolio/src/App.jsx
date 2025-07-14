import React, { useState, useEffect } from "react";
import "./App.css";
import "./Background.css";

function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 720);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 720);
    };
    console.log("test");
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <div className="App">{!isMobile ? <></> : <></>}</div>;
}

export default App;
