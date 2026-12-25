import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Icon from "../components/Icon";

const CATEGORIES = ["Salad", "Rolls", "Deserts", "Sandwich", "Cake", "Pure-Veg", "Pasta", "Noodles", "Burger"];
const LABELS = { Deserts: "Desserts", "Pure-Veg": "Pure Veg" }; // the saved values keep their old spelling
const EMPTY = { name: "", description: "", category: "Salad", price: "" };

const AddItems = ({ url }) => {
  const [data, setData] = useState(EMPTY);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!image) { setPreview(""); return; }
    const link = URL.createObjectURL(image);
    setPreview(link);
    return () => URL.revokeObjectURL(link);
  }, [image]);

  const collect = ({ target: { name, value } }) => setData((prev) => ({ ...prev, [name]: value }));

  const pickImage = (e) => {
    if (e.target.files[0]) setImage(e.target.files[0]);
    e.target.value = ""; // lets the same file be picked again
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!image) return toast.error("Add a photo first");
    setLoading(true);
    try {
      const form = new FormData();
      Object.entries(data).forEach(([key, value]) => form.append(key, value));
      form.append("image", image);
      const res = await axios.post(`${url}/api/food/add`, form);
      if (!res.data.succeeded) throw new Error(res.data.message);
      toast.success(`${data.name} is on the menu`);
      setData(EMPTY);
      setImage(null);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Could not add the dish");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-5.5">
      <h1 className="page-title">Add a dish</h1>

      <div className="card grid gap-8 p-5 sm:p-7 xl:grid-cols-2 xl:gap-10">
        <div>
          <label htmlFor="dish-photo" className="mb-2 block font-medium">Photo</label>
          <label
            htmlFor="dish-photo"
            className={`flex aspect-[9/7] w-full items-center justify-center overflow-hidden rounded-[24px] focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-brand ${
              preview ? "" : "border-2 border-dashed border-[#e39a9a] bg-[#fff7f7] hover:bg-brand-soft"
            }`}
          >
            {preview ? (
              <img src={preview} alt="The photo you chose" className="h-full w-full object-cover" />
            ) : (
              <span className="flex flex-col items-center gap-3 text-lg font-semibold text-brand-dark"><Icon name="photo" className="w-10 h-10" />Choose a photo</span>
            )}
            <input id="dish-photo" type="file" accept="image/*" onChange={pickImage} className="sr-only" />
          </label>
          {preview && (
            <div className="mt-3 flex flex-wrap gap-3">
              <label htmlFor="dish-photo" className="btn-soft">Change photo</label>
              <button type="button" className="btn-soft" onClick={() => setImage(null)}>Remove photo</button>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <label htmlFor="dish-name" className="mb-2 block font-medium">Name</label>
            <input id="dish-name" required name="name" value={data.name} onChange={collect} placeholder="Greek Salad" className="field" />
          </div>
          <div>
            <label htmlFor="dish-description" className="mb-2 block font-medium">Description</label>
            <textarea id="dish-description" required name="description" rows={5} value={data.description} onChange={collect} placeholder="What is in it, and how it tastes" className="field" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="dish-category" className="mb-2 block font-medium">Category</label>
              <select id="dish-category" name="category" value={data.category} onChange={collect} className="field">
                {CATEGORIES.map((c) => <option key={c} value={c}>{LABELS[c] || c}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="dish-price" className="mb-2 block font-medium">Price in dollars</label>
              <input id="dish-price" required type="number" name="price" min="0" step="0.01" value={data.price} onChange={collect} placeholder="12.00" className="field" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn min-h-14 text-base">{loading ? "Adding" : "Add to menu"}</button>
        </div>
      </div>
    </form>
  );
};

export default AddItems;
