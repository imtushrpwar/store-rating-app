import { useState } from "react";
import api from "../api/axios";

function StoreRow({ store, refreshStores }) {
  const [rating, setRating] = useState(
    store.userRating || ""
  );

  const [loading, setLoading] =
    useState(false);

  const validateRating = () => {
    const num = Number(rating);

    if (
      !rating ||
      isNaN(num) ||
      num < 1 ||
      num > 5
    ) {
      alert(
        "Rating must be between 1 and 5"
      );

      return false;
    }

    return true;
  };

  const submitRating = async () => {
    if (!validateRating()) return;

    try {
      setLoading(true);

      await api.post("/ratings", {
        storeId: store.id,
        rating: Number(rating),
      });

      refreshStores();

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to submit rating"
      );
    } finally {
      setLoading(false);
    }
  };

  const updateRating = async () => {
    if (!validateRating()) return;

    try {
      setLoading(true);

      await api.put("/ratings", {
        storeId: store.id,
        rating: Number(rating),
      });

      refreshStores();

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to update rating"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <tr className="border-b hover:bg-slate-50 transition">

      <td className="p-4 font-medium">
        {store.name}
      </td>

      <td className="p-4">
        {store.email}
      </td>

      <td className="p-4">
        {store.address}
      </td>

      <td className="p-4">
        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-semibold">
          ⭐ {store.averageRating}
        </span>
      </td>

      <td className="p-4">
        {store.userRating ? (
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
            {store.userRating}
          </span>
        ) : (
          <span className="text-gray-500">
            Not Rated
          </span>
        )}
      </td>

      <td className="p-4">
        <div className="flex items-center gap-2">

          <input
            type="number"
            min="1"
            max="5"
            step="1"
            placeholder="1-5"
            value={rating}
            onChange={(e) =>
              setRating(e.target.value)
            }
            className="w-20 border rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {store.userRating ? (
            <button
              onClick={updateRating}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-3 py-2 rounded-lg transition"
            >
              {loading
                ? "Updating..."
                : "Update"}
            </button>
          ) : (
            <button
              onClick={submitRating}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-3 py-2 rounded-lg transition"
            >
              {loading
                ? "Submitting..."
                : "Submit"}
            </button>
          )}

        </div>
      </td>

    </tr>
  );
}

export default StoreRow;