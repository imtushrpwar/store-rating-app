import { useEffect, useState } from "react";
import StoreRow from "../components/StoreRow";
import Navbar from "../components/Navbar";
import api from "../api/axios";

function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");
  const [addressSearch, setAddressSearch] =
    useState("");

  const [sortField, setSortField] =
    useState("");

  const [sortOrder, setSortOrder] =
    useState("asc");

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      const res = await api.get("/stores");
      setStores(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const searchStores = async () => {
    if (
      !search.trim() &&
      !addressSearch.trim()
    ) {
      fetchStores();
      return;
    }

    try {
      const res = await api.get(
        `/stores/search?name=${search}&address=${addressSearch}`
      );

      setStores(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const sortStores = (field) => {
    const order =
      sortField === field &&
        sortOrder === "asc"
        ? "desc"
        : "asc";

    setSortField(field);
    setSortOrder(order);

    const sorted = [...stores].sort(
      (a, b) => {

        // Numeric sort
        if (
          field === "averageRating" ||
          field === "userRating"
        ) {
          const valueA =
            Number(a[field] || 0);

          const valueB =
            Number(b[field] || 0);

          return order === "asc"
            ? valueA - valueB
            : valueB - valueA;
        }

        // String sort
        const valueA =
          a[field]
            ?.toString()
            .toLowerCase() || "";

        const valueB =
          b[field]
            ?.toString()
            .toLowerCase() || "";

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
            User Dashboard
          </h1>

          {/* Search Card */}

          <div className="bg-white rounded-xl shadow-md p-6 mb-8">

            <h2 className="text-xl font-semibold mb-4">
              Search Stores
            </h2>

            <div className="grid md:grid-cols-3 gap-3">

              <input
                type="text"
                placeholder="Search by Store Name"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                placeholder="Search by Address"
                value={addressSearch}
                onChange={(e) =>
                  setAddressSearch(e.target.value)
                }
                className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="flex gap-2">

                <button
                  onClick={searchStores}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
                >
                  Search
                </button>

                <button
                  onClick={() => {
                    setSearch("");
                    setAddressSearch("");
                    fetchStores();
                  }}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition"
                >
                  Reset
                </button>

              </div>

            </div>

          </div>

          {/* Stores Table */}

          <div className="bg-white rounded-xl shadow-md p-6">

            <h2 className="text-2xl font-semibold mb-4">
              Stores
            </h2>

            <div className="overflow-x-auto">

              <table className="w-full border-collapse">

                <thead>

                  <tr className="bg-slate-800 text-white">

                    <th
                      className="p-3 text-left cursor-pointer"
                      onClick={() => sortStores("name")}
                    >
                      Store Name ↕
                    </th>

                    <th
                      className="p-3 text-left cursor-pointer"
                      onClick={() => sortStores("email")}
                    >
                      Email ↕
                    </th>

                    <th
                      className="p-3 text-left cursor-pointer"
                      onClick={() => sortStores("address")}
                    >
                      Address ↕
                    </th>

                    <th
                      className="p-3 text-left cursor-pointer"
                      onClick={() =>
                        sortStores("averageRating")
                      }
                    >
                      Average Rating ↕
                    </th>

                    <th
                      className="p-3 text-left cursor-pointer"
                      onClick={() =>
                        sortStores("userRating")
                      }
                    >
                      My Rating ↕
                    </th>

                    <th className="p-3 text-left">
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {stores.length > 0 ? (
                    stores.map((store) => (
                      <StoreRow
                        key={store.id}
                        store={store}
                        refreshStores={fetchStores}
                      />
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="6"
                        className="text-center p-6 text-gray-500"
                      >
                        No stores found
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>
      </div>
    </>
  );
}

export default UserDashboard;