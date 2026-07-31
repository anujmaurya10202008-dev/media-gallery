import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Collection from "./pages/Collection.jsx";
import { Toaster } from "react-hot-toast";
const App = () => {
  return (
    <div className="min-h-screen w-full text-white bg-gray-950">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
      </Routes>
      <Toaster position="top-center" />
    </div>
  );
};

export default App;
