import React, { useState } from "react";

export default function ClientWarehouseCreation() {
  const [form, setForm] = useState({
    name: "",
    registered_name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pin: "",
    country: "",
    return_address: "",
    return_city: "",
    return_pin: "",
    return_state: "",
    return_country: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 text-gray-800">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-blue-700">Client Warehouse Creation</h1>
          <p className="text-sm text-gray-600 mt-1">
            This API is used to register the pickup location in the Delhivery system, which is further used to create the order.
          </p>
        </div>

        {/* Description */}
        <div className="text-sm text-gray-600 space-y-2">
          <ul className="list-disc ml-6 space-y-1">
            <li>Pickup locations or warehouses must be registered before shipment pickup.</li>
            <li>Warehouse name is case-sensitive and must be unique for your account.</li>
            <li>A return address can be configured per warehouse.</li>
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
                <tr className="border-t"><td className="p-3">name (String)</td><td className="p-3">True</td><td className="p-3">Warehouse name (pickup location)</td></tr>
                <tr className="border-t"><td className="p-3">registered_name (String)</td><td className="p-3">False</td><td className="p-3">Registered account name</td></tr>
                <tr className="border-t"><td className="p-3">phone (String)</td><td className="p-3">True</td><td className="p-3">POC contact number</td></tr>
                <tr className="border-t"><td className="p-3">email (String)</td><td className="p-3">False</td><td className="p-3">POC email address</td></tr>
                <tr className="border-t"><td className="p-3">address (String)</td><td className="p-3">False</td><td className="p-3">Complete warehouse address</td></tr>
                <tr className="border-t"><td className="p-3">city (String)</td><td className="p-3">False</td><td className="p-3">City of warehouse</td></tr>
                <tr className="border-t"><td className="p-3">pin (String)</td><td className="p-3">True</td><td className="p-3">Warehouse pincode</td></tr>
                <tr className="border-t"><td className="p-3">country (String)</td><td className="p-3">False</td><td className="p-3">Warehouse country</td></tr>
                <tr className="border-t"><td className="p-3">return_address (String)</td><td className="p-3">True</td><td className="p-3">Return address</td></tr>
                <tr className="border-t"><td className="p-3">return_city (String)</td><td className="p-3">False</td><td className="p-3">Return city</td></tr>
                <tr className="border-t"><td className="p-3">return_pin (String)</td><td className="p-3">False</td><td className="p-3">Return pincode</td></tr>
                <tr className="border-t"><td className="p-3">return_state (String)</td><td className="p-3">False</td><td className="p-3">Return state</td></tr>
                <tr className="border-t"><td className="p-3">return_country (String)</td><td className="p-3">False</td><td className="p-3">Return country</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Rate Limit */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Rate Limit and Latency</h2>
          <table className="w-full border rounded-lg text-sm">
            <tbody>
              <tr className="border-t"><td className="p-3">Average Latency (Production)</td><td className="p-3">172.45ms</td></tr>
              <tr className="border-t"><td className="p-3">P99 Latency (Production)</td><td className="p-3">396.31ms</td></tr>
              <tr className="border-t"><td className="p-3">Rate Limit (Requests / 5 Min / IP)</td><td className="p-3">NA</td></tr>
            </tbody>
          </table>
        </div>

        {/* Form */}
        <div className="border-t pt-6 space-y-4">
          <h2 className="text-lg font-semibold">Create Warehouse</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.keys(form).map((key) => (
              <input
                key={key}
                name={key}
                placeholder={key.replace(/_/g, " ")}
                onChange={handleChange}
                className="border p-3 rounded-lg"
              />
            ))}
          </div>
          <button className="px-6 py-3 rounded-lg bg-blue-600 text-white">Create Warehouse</button>
        </div>
      </div>
    </div>
  );
}
