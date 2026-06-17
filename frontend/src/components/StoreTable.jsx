import { useState } from "react";

export default function StoreTable({ stores }) {

  const [sortField, setSortField] =
    useState("");

  const [sortOrder, setSortOrder] =
    useState("asc");

  const sortStores = (field) => {
    const order =
      sortField === field &&
      sortOrder === "asc"
        ? "desc"
        : "asc";

    setSortField(field);
    setSortOrder(order);

    stores.sort((a, b) => {
      let valueA;
      let valueB;

      if (field === "owner") {
        valueA =
          a.owner?.name?.toLowerCase() || "";

        valueB =
          b.owner?.name?.toLowerCase() || "";
      }
      else if (field === "averageRating") {
        valueA = Number(
          a.averageRating || 0
        );

        valueB = Number(
          b.averageRating || 0
        );

        return order === "asc"
          ? valueA - valueB
          : valueB - valueA;
      }
      else {
        valueA =
          a[field]
            ?.toString()
            .toLowerCase() || "";

        valueB =
          b[field]
            ?.toString()
            .toLowerCase() || "";
      }

      return order === "asc"
        ? valueA.localeCompare(valueB)
        : valueB.localeCompare(valueA);
    });
  };

  return (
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
                onClick={() =>
                  sortStores("name")
                }
              >
                Store Name ↕
              </th>

              <th
                className="p-3 text-left cursor-pointer"
                onClick={() =>
                  sortStores("email")
                }
              >
                Email ↕
              </th>

              <th
                className="p-3 text-left cursor-pointer"
                onClick={() =>
                  sortStores("address")
                }
              >
                Address ↕
              </th>

              <th
                className="p-3 text-left cursor-pointer"
                onClick={() =>
                  sortStores("owner")
                }
              >
                Owner ↕
              </th>

              <th
                className="p-3 text-left cursor-pointer"
                onClick={() =>
                  sortStores("averageRating")
                }
              >
                Average Rating ↕
              </th>

            </tr>
          </thead>

          <tbody>

            {[...stores].map(
              (store) => (
                <tr
                  key={store.id}
                  className="border-b hover:bg-slate-50"
                >
                  <td className="p-3">
                    {store.name}
                  </td>

                  <td className="p-3">
                    {store.email}
                  </td>

                  <td className="p-3">
                    {store.address}
                  </td>

                  <td className="p-3">
                    {store.owner?.name}
                  </td>

                  <td className="p-3">
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-semibold">
                      ⭐{" "}
                      {Number(
                        store.averageRating || 0
                      ).toFixed(1)}
                    </span>
                  </td>

                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}