import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";

function App() {
  return (
    <BrowserRouter>
      <div className="p-6">

        <nav className="flex gap-4 mb-6">
          <Link 
            to="/" 
            className="bg-blue-500 text-white px-4 py-2"
          >
            Dashboard
          </Link>

          <Link 
            to="/products"
            className="bg-green-500 text-white px-4 py-2"
          >
            Products
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;