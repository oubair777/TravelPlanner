"use client";
import Navbar from "../components/Navbar";
import { useState } from "react";
import axios from "axios";

export default function CreateTrip() {
  const [form, setForm] = useState({
    destination: "",
    days: "",
    budgetType: "Medium",
    interests: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/trips",
        {
          destination: form.destination,
          days: Number(form.days),
          budgetType: form.budgetType,
          interests: form.interests.split(",")
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Trip Created");

      console.log(res.data);

    } catch (err) {
      console.log(err);
      alert("Failed");
    }
  };

  return (
    <>
  
  <Navbar />
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">
        Create Trip
      </h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 max-w-md"
      >
        <input
          placeholder="Destination"
          className="border p-2"
          onChange={(e) =>
            setForm({
              ...form,
              destination: e.target.value
            })
          }
        />

        <input
          placeholder="Days"
          className="border p-2"
          onChange={(e) =>
            setForm({
              ...form,
              days: e.target.value
            })
          }
        />

        <input
          placeholder="Budget"
          className="border p-2"
          onChange={(e) =>
            setForm({
              ...form,
              budgetType: e.target.value
            })
          }
        />

        <input
          placeholder="Food,Culture,Shopping"
          className="border p-2"
          onChange={(e) =>
            setForm({
              ...form,
              interests: e.target.value
            })
          }
        />

        <button
          className="bg-blue-500 text-white p-2"
        >
          Create Trip
        </button>
      </form>
    </div>
    </>
  );
}