import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import DishPhoto from "../components/DishPhoto";
import Icon from "../components/Icon";
import { money } from "../utils/orders";

const ListItems = ({ url }) => {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [search, setSearch] = useState("");
  const [confirming, setConfirming] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const fetchDishes = useCallback(async () => {
    setLoading(true);
    setFailed(false);
    try {
      const { data } = await axios.get(`${url}/api/food/get`);
      setDishes(data.food || []);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => { fetchDishes(); }, [fetchDishes]);

  const removeDish = async (id) => {
    setDeleting(id);
    try {
      const { data } = await axios.delete(`${url}/api/food/remove`, { data: { id } });
      if (!data.success) throw new Error(data.message);
      setDishes((prev) => prev.filter((d) => d._id !== id));
      toast.success("Dish deleted");
    } catch {
      toast.error("Could not delete the dish. Try again.");
    } finally {
      setDeleting(null);
      setConfirming(null);
    }
  };

  const term = search.trim().toLowerCase();
  const shown = dishes.filter((d) => `${d.name} ${d.category}`.toLowerCase().includes(term));
  const average = dishes.length ? dishes.reduce((sum, d) => sum + d.price, 0) / dishes.length : 0;

  const message = failed
    ? "Could not load the menu. Check that the backend is running, then reload the page."
    : loading
      ? "Loading the menu"
      : !dishes.length
        ? "No dishes yet. Add your first one."
        : !shown.length
          ? "No dishes match."
          : "";

  return (
    <div className="flex flex-col gap-5.5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Menu</h1>
          {dishes.length > 0 && (
            <p className="mt-1 text-muted">
              {dishes.length} {dishes.length === 1 ? "dish" : "dishes"}, {money(average)} on average
            </p>
          )}
        </div>
        <Link to="/add" className="btn"><Icon name="plus" /> Add a dish</Link>
      </div>

      <section aria-label="Dish list" className="card px-5 pt-6 pb-3 sm:px-6.5">
        <input
          id="dish-search"
          type="search"
          aria-label="Search dishes"
          placeholder="Dish or category"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="field mb-5 sm:max-w-80"
        />

        {message ? (
          <p role="status" className="py-12 text-center text-lg font-medium text-muted">{message}</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Dish</th>
                <th scope="col">Category</th>
                <th scope="col" className="num">Price</th>
                <th scope="col" className="num w-64">Action</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((d) => (
                <tr key={d._id}>
                  <th scope="row">
                    <div className="flex items-center gap-4">
                      <DishPhoto src={d.image} className="h-17 w-21 rounded-[18px]" />
                      <div className="max-w-[56ch]">
                        <div className="text-base">{d.name}</div>
                        <div className="text-sm font-normal text-muted">{d.description}</div>
                      </div>
                    </div>
                  </th>
                  <td data-label="Category"><span className="chip bg-brand-soft text-brand-dark">{d.category}</span></td>
                  <td data-label="Price" className="num font-semibold">{money(d.price)}</td>
                  <td className="num">
                    {confirming === d._id ? (
                      <div className="flex gap-2 lg:justify-end">
                        <button type="button" className="btn-soft" disabled={deleting === d._id} onClick={() => setConfirming(null)}>Keep</button>
                        <button type="button" autoFocus className="btn" disabled={deleting === d._id} onClick={() => removeDish(d._id)}>
                          {deleting === d._id ? "Deleting" : "Yes, delete"}
                        </button>
                      </div>
                    ) : (
                      <button type="button" aria-label={`Delete ${d.name}`} className="btn-soft" onClick={() => setConfirming(d._id)}>Delete</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
};

export default ListItems;
