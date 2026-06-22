"use client";

import { use } from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
export default function TripDetails({ params }) {

  const { id } = use(params);

  const [trip, setTrip] = useState(null);

  useEffect(() => {

    const fetchTrip = async () => {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:5000/api/trips/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTrip(res.data);
    };

    fetchTrip();

  }, [id]);

  if (!trip) return <h1>Loading...</h1>;

  return (
      <>
      
      <Navbar />
    <div className="p-10">
      <h1 className="text-3xl font-bold">
        {trip.destination}
      </h1>

      <p>Days: {trip.days}</p>
      <p>Budget: {trip.budgetType}</p>
      <p>
        Interests: {trip.interests?.join(", ")}
      </p>
 
    </div>
    </>
  );
}