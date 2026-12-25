import { useCallback, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

// Keeps every order in one place, so the menu badge, Home and Orders always agree
export const useOrders = (url) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [updating, setUpdating] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      // The API sends orders in pages, so collect them all
      const all = [];
      let page = 1;
      let last = 1;
      do {
        const { data } = await axios.get(`${url}/api/order/orders`, { params: { page, limit: 100 } });
        if (!data.success) throw new Error(data.message);
        all.push(...data.orders);
        last = data.totalPages;
        page += 1;
      } while (page <= last);
      setOrders(all);
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, [url]);

  const updateStatus = async (orderId, status) => {
    setUpdating(orderId);
    try {
      const { data } = await axios.put(`${url}/api/order/update-status`, { orderId, status });
      if (!data.success) throw new Error(data.message);
      setOrders((prev) => prev.map((o) => (o._id === orderId ? { ...o, status } : o)));
      toast.success("Status updated");
    } catch {
      toast.error("Could not update the status. Try again.");
    } finally {
      setUpdating(null);
    }
  };

  return { orders, loading, failed, updating, refresh, updateStatus };
};
