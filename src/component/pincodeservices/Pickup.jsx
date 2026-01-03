import React, { useState } from "react";

export default function PickupRequestCreation() {
  const [form, setForm] = useState({
    pickup_time: "",
    pickup_date: "",
    pickup_location: "",
    expected_package_count: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 text-gray-800">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-blue-700">Pickup Request Creation</h1>
          <p className="text-sm text-gray-600 mt-1">
            The Pickup Request Creation API is used to initiate a pickup request once an order has been manifested and is ready for collection.
          </p>
        </div>

        {/* Description */}
        <div className="text-sm text-gray-600 space-y-2">
          <ul className="list-disc ml-6 space-y-1">
            <li>Pickup request is raised against the warehouse location, not the waybill number.</li>
            <li>Multiple waybills from the same location require only one pickup request.</li>
            <li>Separate pickup requests are required for different warehouse locations.</li>
            <li>Shipment label must include recipient address, barcode, and tracking details.</li>
            <li>The ideal time to create a pickup request is when shipment is packed and ready.</li>
            <li>Pickup requests can also be created from One Panel; auto-pickup can be enabled via POC.</li>
          </ul>
        </div>

        {/* Parameters */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Parameters</h2>
          <div className="overflow-x-auto">
            <table className="w-full border rounded-lg text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-left">Parameter</th>
                  <th className="p-3 text-left">Mandatory</th>
                  <th className="p-3 text-left">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="p-3">pickup_time (String)</td>
                  <td className="p-3">True</td>
                  <td className="p-3">Time for the pickup (HH:mm:ss)</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">pickup_date (String)</td>
                  <td className="p-3">True</td>
                  <td className="p-3">Date for the pickup (YYYY-MM-DD)</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">pickup_location (String)</td>
                  <td className="p-3">True</td>
                  <td className="p-3">Registered client warehouse pickup location</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">expected_package_count (Integer)</td>
                  <td className="p-3">True</td>
                  <td className="p-3">Number of packages to be picked up</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Rate Limit */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Rate Limit and Latency</h2>
          <table className="w-full border rounded-lg text-sm">
            <tbody>
              <tr className="border-t">
                <td className="p-3">Average Latency (Production)</td>
                <td className="p-3">242.37ms</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">P99 Latency (Production)</td>
                <td className="p-3">885.95ms</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">Rate Limit (Requests / 5 Min / IP)</td>
                <td className="p-3">4000</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Form */}
        <div className="border-t pt-6 space-y-4">
          <h2 className="text-lg font-semibold">Create Pickup Request</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="time"
              name="pickup_time"
              onChange={handleChange}
              className="border p-3 rounded-lg"
            />
            <input
              type="date"
              name="pickup_date"
              onChange={handleChange}
              className="border p-3 rounded-lg"
            />
            <input
              type="text"
              name="pickup_location"
              placeholder="Pickup Location"
              onChange={handleChange}
              className="border p-3 rounded-lg"
            />
            <input
              type="number"
              name="expected_package_count"
              placeholder="Expected Package Count"
              onChange={handleChange}
              className="border p-3 rounded-lg"
            />
          </div>

          <button className="px-6 py-3 rounded-lg bg-blue-600 text-white">
            Create Pickup Request
          </button>
        </div>
      </div>
    </div>
  );
}
