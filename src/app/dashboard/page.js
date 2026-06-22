"use client";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function Dashboard() {

  const [trips, setTrips] = useState([]);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/trips",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTrips(res.data);

    } catch (error) {
      console.log(error);
    }

  };

  const deleteTrip = async (id) => {

    try {

      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/trips/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchTrips();

    } catch (error) {
      console.log(error);
    }

  };

  return (
      <>
      
      <Navbar />
    <div className="p-8">

      <div className="flex justify-between mb-6">

        <h1 className="text-3xl font-bold">
          My Trips
        </h1>

        <Link
          href="/create-trip"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Create Trip
        </Link>

      </div>

      {trips.map((trip) => (

        <div
          key={trip._id}
          className="border p-4 rounded mb-4"
        >

          <h2 className="text-xl font-bold">
            {trip.destination}
          </h2>

          <p>Days: {trip.days}</p>

          <p>Budget: {trip.budgetType}</p>

          <div className="mt-3 flex gap-3">

            <Link
              href={`/trips/${trip._id}`}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              View
            </Link>

            <button
              onClick={() => deleteTrip(trip._id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>

          </div>

        </div>

      ))}

    </div>
  </>
  );
}