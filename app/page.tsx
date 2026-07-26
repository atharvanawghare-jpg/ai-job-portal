"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import jobsData from "./data/jobs";

export default function Home() {
  const [jobs] = useState(jobsData);
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-100">
        {/* Hero Section */}
        <section className="bg-blue-600 text-white text-center py-20">
          <h1 className="text-5xl font-bold">AI Job Portal</h1>

          <p className="mt-4 text-xl">
            Find your dream job powered by AI
          </p>

          <button className="mt-8 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200">
            Explore Jobs
          </button>
        </section>

        {/* Jobs Section */}
        <section className="p-10">
          <h2 className="text-3xl font-bold mb-8">
            Available Jobs
          </h2>

          <input
            type="text"
            placeholder="Search jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full mb-8 p-3 border rounded-lg"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs
              .filter(
                (job) =>
                  job.title.toLowerCase().includes(search.toLowerCase()) ||
                  job.company.toLowerCase().includes(search.toLowerCase()) ||
                  job.location.toLowerCase().includes(search.toLowerCase()) ||
                  job.description.toLowerCase().includes(search.toLowerCase())
              )
              .map((job) => (
                <div
                  key={job.id}
                  className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition"
                >
                  <h3 className="text-xl font-bold text-blue-600">
                    {job.title}
                  </h3>

                  <p className="mt-2">
                    <strong>Company:</strong> {job.company}
                  </p>

                  <p>
                    <strong>Location:</strong> {job.location}
                  </p>

                  <p className="mt-3 text-gray-600">
                    {job.description}
                  </p>

                  <button className="mt-5 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    Apply Now
                  </button>
                </div>
              ))}
          </div>
        </section>
      </main>
    </>
  );
}