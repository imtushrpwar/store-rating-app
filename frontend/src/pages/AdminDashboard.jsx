import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

import CreateUserForm from "../components/CreateUserForm";
import CreateStoreForm from "../components/CreateStoreForm";
import StoreTable from "../components/StoreTable";
import { Link } from "react-router-dom";

function AdminDashboard() {

  const [userSortField, setUserSortField] =
    useState("");

  const [userSortOrder, setUserSortOrder] =
    useState("asc");

  const [storeSortField, setStoreSortField] =
    useState("");

  const [filters, setFilters] =
    useState({
      name: "",
      email: "",
      address: "",
      role: "",
    });

  const searchUsers = async () => {
    try {

      const query =
        new URLSearchParams(
          filters
        ).toString();

      const res = await api.get(
        `/admin/users/search?${query}`
      );

      setUsers(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  const [storeSortOrder, setStoreSortOrder] =
    useState("asc");
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  useEffect(() => {
    fetchDashboard();
    fetchUsers();
    fetchStores();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/admin/dashboard");
      setDashboard(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get("/admin/users");
      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchStores = async () => {
    try {
      const res = await api.get("/admin/stores");
      setStores(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const storeOwners = users.filter(
    (user) => user.role === "STORE_OWNER"
  );

  if (!dashboard) {
    return <h2>Loading...</h2>;
  }

  const sortUsers = (field) => {
    const order =
      userSortField === field &&
        userSortOrder === "asc"
        ? "desc"
        : "asc";

    setUserSortField(field);
    setUserSortOrder(order);

    const sorted = [...users].sort(
      (a, b) => {

        const valueA =
          a[field]?.toString().toLowerCase();

        const valueB =
          b[field]?.toString().toLowerCase();

        return order === "asc"
          ? valueA.localeCompare(valueB)
          : valueB.localeCompare(valueA);
      }
    );

    setUsers(sorted);
  };

  const sortStores = (field) => {
    const order =
      storeSortField === field &&
        storeSortOrder === "asc"
        ? "desc"
        : "asc";

    setStoreSortField(field);
    setStoreSortOrder(order);

    const sorted = [...stores].sort(
      (a, b) => {

        const valueA =
          a[field]?.toString().toLowerCase();

        const valueB =
          b[field]?.toString().toLowerCase();

        return order === "asc"
          ? valueA.localeCompare(valueB)
          : valueB.localeCompare(valueA);
      }
    );

    setStores(sorted);
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 p-6">
        <div className="max-w-7xl mx-auto">

          <h1 className="text-4xl font-bold mb-6 text-slate-800">
            Admin Dashboard
          </h1>

          {/* Statistics Cards */}

          <div className="grid md:grid-cols-3 gap-6 mb-8">

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-gray-500 text-sm">
                Total Users
              </h3>

              <p className="text-4xl font-bold text-blue-600">
                {dashboard.totalUsers}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-gray-500 text-sm">
                Total Stores
              </h3>

              <p className="text-4xl font-bold text-green-600">
                {dashboard.totalStores}
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-gray-500 text-sm">
                Total Ratings
              </h3>

              <p className="text-4xl font-bold text-purple-600">
                {dashboard.totalRatings}
              </p>
            </div>

          </div>

          {/* Forms */}

          <div className="grid lg:grid-cols-2 gap-6 mb-8">

            <div className="bg-white rounded-xl shadow-md p-6">
              <CreateUserForm
                onSuccess={() => {
                  fetchUsers();
                  fetchDashboard();
                }}
              />
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <CreateStoreForm
                storeOwners={storeOwners}
                onSuccess={() => {
                  fetchStores();
                  fetchDashboard();
                }}
              />
            </div>

          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mb-8">

            <h2 className="text-xl font-semibold mb-4">
              Filter Users
            </h2>

            <div className="grid md:grid-cols-4 gap-4">

              <input
                placeholder="Name"
                className="border rounded-lg p-2"
                value={filters.name}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    name: e.target.value,
                  })
                }
              />

              <input
                placeholder="Email"
                className="border rounded-lg p-2"
                value={filters.email}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    email: e.target.value,
                  })
                }
              />

              <input
                placeholder="Address"
                className="border rounded-lg p-2"
                value={filters.address}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    address: e.target.value,
                  })
                }
              />

              <select
                className="border rounded-lg p-2"
                value={filters.role}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    role: e.target.value,
                  })
                }
              >
                <option value="">
                  All Roles
                </option>

                <option value="ADMIN">
                  ADMIN
                </option>

                <option value="USER">
                  USER
                </option>

                <option value="STORE_OWNER">
                  STORE OWNER
                </option>
              </select>

            </div>

            <div className="mt-4 flex gap-2">

              <button
                onClick={searchUsers}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Search
              </button>

              <button
                onClick={() => {
                  setFilters({
                    name: "",
                    email: "",
                    address: "",
                    role: "",
                  });

                  fetchUsers();
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded-lg"
              >
                Reset
              </button>

            </div>

          </div>

          {/* Users Table */}

          <div className="bg-white rounded-xl shadow-md p-6 mb-8">

            <h2 className="text-2xl font-semibold mb-4">
              Users
            </h2>

            <div className="overflow-x-auto">

              <table className="w-full border-collapse">

                <thead>

                  <tr className="bg-slate-800 text-white">

                    <th
                      className="p-3 text-left cursor-pointer"
                      onClick={() => sortUsers("name")}
                    >
                      Name ↕
                    </th>

                    <th
                      className="p-3 text-left cursor-pointer"
                      onClick={() => sortUsers("email")}
                    >
                      Email ↕
                    </th>

                    <th
                      className="p-3 text-left cursor-pointer"
                      onClick={() => sortUsers("address")}
                    >
                      Address ↕
                    </th>

                    <th
                      className="p-3 text-left cursor-pointer"
                      onClick={() => sortUsers("role")}
                    >
                      Role ↕
                    </th>
                    <th className="p-3">
                      Action
                    </th>
                  </tr>

                </thead>

                <tbody>

                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b hover:bg-slate-50"
                    >
                      <td className="p-3">
                        {user.name}
                      </td>

                      <td className="p-3">
                        {user.email}
                      </td>

                      <td className="p-3">
                        {user.address}
                      </td>

                      <td className="p-3">

                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold
                        ${user.role === "ADMIN"
                              ? "bg-red-100 text-red-700"
                              : user.role === "STORE_OWNER"
                                ? "bg-green-100 text-green-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                        >
                          {user.role}
                        </span>

                      </td>
                      <td className="p-3">

                        <Link
                          to={`/admin/users/${user.id}`}
                          className="bg-blue-600 text-white px-3 py-1 rounded"
                        >
                          View
                        </Link>

                      </td>
                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </div>

          < StoreTable
            stores={stores}
            sortStores={sortStores}
          />

        </div>
      </div>
    </>
  );
}

export default AdminDashboard;