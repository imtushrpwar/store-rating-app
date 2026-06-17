import { useState } from "react";
import api from "../api/axios";

function CreateUserForm({ onSuccess }) {
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "USER",
  });

 const validateForm = () => {

  if (
    form.name.trim().length < 10 ||
    form.name.trim().length > 50
  ) {
    return "Name must be between 10 and 50 characters";
  }

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(form.email)) {
    return "Please enter a valid email";
  }

  if (form.address.length > 400) {
    return "Address cannot exceed 400 characters";
  }

  const passwordRegex =
    /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/;

  if (
    !passwordRegex.test(form.password)
  ) {
    return "Password must be 8-16 chars with 1 uppercase and 1 special character";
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
        "/admin/users",
        form
      );

      setForm({
        name: "",
        email: "",
        password: "",
        address: "",
        role: "USER",
      });

      onSuccess();

      alert("User Created");

    } catch (error) {

      setError(
        error.response?.data?.message ||
        "Failed to create user"
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <h2 className="text-xl font-semibold">
        Create User
      </h2>

      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded">
          {error}
        </div>
      )}

      <input
        className="w-full border rounded-lg px-3 py-2"
        placeholder="Full Name"
        value={form.name}
        required
        onChange={(e) =>
          setForm({
            ...form,
            name: e.target.value,
          })
        }
      />

      <input
        className="w-full border rounded-lg px-3 py-2"
        type="email"
        required
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({
            ...form,
            email: e.target.value,
          })
        }
      />

      <textarea
        className="w-full border rounded-lg px-3 py-2"
        placeholder="Address"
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

      <input
        className="w-full border rounded-lg px-3 py-2"
        type="password"
        required
        placeholder="Password"
        value={form.password}
        onChange={(e) =>
          setForm({
            ...form,
            password: e.target.value,
          })
        }
      />

      <select
        className="w-full border rounded-lg px-3 py-2"
        required
        value={form.role}
        onChange={(e) =>
          setForm({
            ...form,
            role: e.target.value,
          })
        }
      >
        <option value="USER">
          USER
        </option>

        <option value="ADMIN">
          ADMIN
        </option>

        <option value="STORE_OWNER">
          STORE OWNER
        </option>
      </select>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
      >
        Create User
      </button>
    </form>
  );
}

export default CreateUserForm;