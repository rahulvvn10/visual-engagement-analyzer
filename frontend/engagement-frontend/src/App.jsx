import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Action from "./pages/Action";
import Analyze from "./pages/Analyze";
import HowToUse from "./pages/HowToUse";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/action" element={<Action />} />
        <Route path="/analyze" element={<Analyze />} />
        <Route path="/usage" element={<HowToUse/>}/>
      </Routes>
    </BrowserRouter>
  );
}
