import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import AddItems from "./pages/Add-Items";
import ListItems from "./pages/List-Items";
import Orders from "./pages/Orders";
import { useOrders } from "./utils/useOrders";

const URL = "http://localhost:4000";

const App = () => {
  const store = useOrders(URL);
  const { refresh } = store;
  const { pathname } = useLocation();

  // Fetch fresh orders each time a page opens
  useEffect(() => { refresh(); }, [refresh, pathname]);

  return (
    <div className="min-h-screen lg:flex">
      <ToastContainer position="bottom-right" autoClose={2500} />
      <Sidebar waiting={store.orders.filter((o) => o.status === "Food Processing").length} />
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-7 lg:px-9 lg:py-7">
        <div className="mx-auto max-w-[1360px]">
          <Routes>
            <Route path="/"       element={<Home   {...store} />} />
            <Route path="/orders" element={<Orders {...store} />} />
            <Route path="/list"   element={<ListItems url={URL} />} />
            <Route path="/add"    element={<AddItems  url={URL} />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
