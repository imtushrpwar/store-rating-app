import { useState } from "react";
import api from "../api/axios";

function CreateStoreForm({
  storeOwners,
  onSuccess,
}) {
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    ownerId: "",
  });

  const validateForm = () => {

    if (
      form.name.trim().length < 5 ||
      form.name.trim().length > 60
    ) {
      return "Store name must be between 5 and 60 characters";
    }

    if (!form.email.trim()) {
      return "Store email is required";
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      return "Please enter a valid email";
    }

    if (!form.address.trim()) {
      return "Address is required";
    }

    if (form.address.length > 400) {
      return "Address cannot exceed 400 characters";
    }

    if (!form.ownerId) {
      return "Please select a store owner";
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    const validationError =
      validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      await api.post(
        "/admin/stores",
        {
          ...form,
          ownerId: Number(
            form.ownerId
          ),
        }
      );

      setForm({
        name: "",
        email: "",
        address: "",
        ownerId: "",
      });

      onSuccess();

      alert(
        "Store Created Successfully"
      );

    } catch (error) {

      setError(
        error.response?.data?.message ||
        "Failed to create store"
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <h2 className="text-xl font-semibold">
        Create Store
      </h2>

      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded">
          {error}
        </div>
      )}

      <input
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        placeholder="Store Name"
        required
        value={form.name}
        onChange={(e) =>
          setForm({
            ...form,
            name: e.target.value,
          })
        }
      />

      <input
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        type="email"
        placeholder="Store Email"
        required
        value={form.email}
        onChange={(e) =>
          setForm({
            ...form,
            email: e.target.value,
          })
        }
      />

      <textarea
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        placeholder="Store Address"
        rows="3"
        required
        value={form.address}
        onChange={(e) =>
          setForm({
            ...form,
            address: e.target.value,
          })
        }
      />

      <select
        className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        required
        value={form.ownerId}
        onChange={(e) =>
          setForm({
            ...form,
            ownerId: e.target.value,
          })
        }
      >
        <option value="">
          Select Store Owner
        </option>

        {storeOwners.map(
          (owner) => (
            <option
              key={owner.id}
              value={owner.id}
            >
              {owner.name}
            </option>
          )
        )}
      </select>

      <button
        type="submit"
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
      >
        Create Store
      </button>
    </form>
  );
}

export default CreateStoreForm;