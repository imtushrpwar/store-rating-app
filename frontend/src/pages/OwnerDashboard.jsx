import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function OwnerDashboard() {
  const [data, setData] = useState(null);
  const [sortField, setSortField] =
    useState("");

  const [sortOrder, setSortOrder] =
    useState("asc");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get(
        "/owner/dashboard"
      );

      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!data) {
    return (
      <>
        <Navbar />
        <div className="flex justify-center items-center h-screen">
          <h2 className="text-2xl font-semibold">
            Loading...
          </h2>
        </div>
      </>
    );
  }

  const sortRatings = (field) => {
    const order =
      sortField === field &&
        sortOrder === "asc"
        ? "desc"
        : "asc";

    setSortField(field);
    setSortOrder(order);

    const sortedUsers = [
      ...data.ratedUsers,
    ].sort((a, b) => {

      let valueA;
      let valueB;

      if (field === "name") {
        valueA =
          a.user.name.toLowerCase();

        valueB =
          b.user.name.toLowerCase();
      }
      else if (field === "email") {
        valueA =
          a.user.email.toLowerCase();

        valueB =
          b.user.email.toLowerCase();
      }
      else if (field === "rating") {
        valueA = a.rating;
        valueB = b.rating;

        return order === "asc"
          ? valueA - valueB
          : valueB - valueA;
      }

      return order === "asc"
        ? valueA.localeCompare(valueB)
        : valueB.localeCompare(valueA);
    });

    setData({
      ...data,
      ratedUsers: sortedUsers,
    });
  };


  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 p-6">
        <div className="max-w-7xl mx-auto">

          <h1 className="text-4xl font-bold mb-6 text-slate-800">
            Store Owner Dashboard
          </h1>

          {/* Store Information */}

          <div className="grid md:grid-cols-2 gap-6 mb-8">

            <div className="bg-white rounded-xl shadow-md p-6">

              <h3 className="text-gray-500 text-sm">
                Store Name
              </h3>

              <p className="text-3xl font-bold text-slate-800 mt-2">
                {data.storeName}
              </p>

            </div>

            <div className="bg-white rounded-xl shadow-md p-6">

              <h3 className="text-gray-500 text-sm">
                Average Rating
              </h3>

              <p className="text-4xl font-bold text-yellow-500 mt-2">
                ⭐ {data.averageRating}
              </p>

            </div>

          </div>

          {/* Rated Users Table */}

          <div className="bg-white rounded-xl shadow-md p-6">

            <h2 className="text-2xl font-semibold mb-4">
              Users Who Rated Your Store
            </h2>

            <div className="overflow-x-auto">

              <table className="w-full border-collapse">

                <thead>

                  <tr className="bg-slate-800 text-white">

                    <th
                      className="p-3 text-left cursor-pointer"
                      onClick={() => sortRatings("name")}
                    >
                      User Name ↕
                    </th>

                    <th
                      className="p-3 text-left cursor-pointer"
                      onClick={() => sortRatings("email")}
                    >
                      Email ↕
                    </th>

                    <th
                      className="p-3 text-left cursor-pointer"
                      onClick={() => sortRatings("rating")}
                    >
                      Rating ↕
                    </th>

                  </tr>
                </thead>

                <tbody>

                  {data.ratedUsers.length > 0 ? (
                    data.ratedUsers.map(
                      (rating) => (
                        <tr
                          key={rating.id}
                          className="border-b hover:bg-slate-50"
                        >
                          <td className="p-3">
                            {rating.user.name}
                          </td>

                          <td className="p-3">
                            {rating.user.email}
                          </td>

                          <td className="p-3">

                            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-semibold">
                              ⭐ {rating.rating}
                            </span>

                          </td>
                        </tr>
                      )
                    )
                  ) : (
                    <tr>
                      <td
                        colSpan="3"
                        className="text-center p-6 text-gray-500"
                      >
                        No ratings yet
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

export default OwnerDashboard;