import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./componet/Navbar";
import ContactUs from "./componet/ContactUs";
import ContactHeader from "./componet/ContactHeader";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Navbar />
      <ContactHeader />
      <ContactUs />
    </div>
  );
}

export default App;
