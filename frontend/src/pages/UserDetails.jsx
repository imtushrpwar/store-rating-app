import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function UserDetails() {

  const { id } = useParams();

  const [user, setUser] =
    useState(null);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {

      const res =
        await api.get(
          `/admin/users/${id}`
        );

      setUser(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  if (!user) {
    return (
      <h2>Loading...</h2>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 p-6">

        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-6">

          <h1 className="text-3xl font-bold mb-6">
            User Details
          </h1>

          <div className="space-y-4">

            <p>
              <strong>Name:</strong>{" "}
              {user.name}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {user.email}
            </p>

            <p>
              <strong>Address:</strong>{" "}
              {user.address}
            </p>

            <p>
              <strong>Role:</strong>{" "}
              {user.role}
            </p>

            {user.role ===
              "STORE_OWNER" && (
              <p>
                <strong>
                  Average Rating:
                </strong>{" "}
                ⭐{" "}
                {user.averageRating}
              </p>
            )}

          </div>

        </div>

      </div>
    </>
  );
}

export default UserDetails;