import React, { useState } from "react";

export default function ClientWarehouseUpdate() {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    pin: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Update Warehouse Payload:", formData);
    // API call goes here
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 text-gray-800">
      <div className="max-w-5xl mx-auto bg-white shadow rounded-lg p-6">
        {/* Header */}
        <h1 className="text-2xl font-semibold mb-2">
          Client Warehouse Updation
        </h1>
        <p className="text-sm text-gray-600 mb-4">
          This API is used to edit/update an existing Warehouse
        </p>

        {/* Notes */}
        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 mb-6">
          <li>Warehouse name cannot be updated.</li>
          <li>
            You must provide the warehouse name along with the fields you wish
            to update.
          </li>
          <li>
            Only the parameters listed below can be updated for the given
            warehouse name.
          </li>
        </ul>

        {/* Parameters Table */}
        <h2 className="text-lg font-semibold mb-3">Parameters</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full border border-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-4 py-2 text-left">PARAMETERS</th>
                <th className="border px-4 py-2 text-left">MANDATORY</th>
                <th className="border px-4 py-2 text-left">DESCRIPTION</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-4 py-2 font-medium">name</td>
                <td className="border px-4 py-2">True</td>
                <td className="border px-4 py-2">
                  Warehouse name in our system for which the details need to be
                  updated.
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2 font-medium">address</td>
                <td className="border px-4 py-2">False</td>
                <td className="border px-4 py-2">
                  Address that needs to be updated.
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2 font-medium">pin</td>
                <td className="border px-4 py-2">True</td>
                <td className="border px-4 py-2">
                  Pincode for the warehouse that needs to be updated.
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2 font-medium">phone</td>
                <td className="border px-4 py-2">False</td>
                <td className="border px-4 py-2">
                  Phone number that needs to be updated.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Update Form */}
        <h2 className="text-lg font-semibold mb-3">
          Update Warehouse Details
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div>
            <label className="text-sm font-medium">Warehouse Name *</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full mt-1 border rounded px-3 py-2 text-sm"
              placeholder="Warehouse Name"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Pincode *</label>
            <input
              name="pin"
              value={formData.pin}
              onChange={handleChange}
              required
              className="w-full mt-1 border rounded px-3 py-2 text-sm"
              placeholder="Pincode"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              className="w-full mt-1 border rounded px-3 py-2 text-sm"
              placeholder="Updated Address"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Phone</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full mt-1 border rounded px-3 py-2 text-sm"
              placeholder="Phone Number"
            />
          </div>

          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded text-sm hover:bg-blue-700"
            >
              Update Warehouse
            </button>
          </div>
        </form>

        {/* Rate Limit */}
        <h2 className="text-lg font-semibold mt-8 mb-3">
          Rate Limit and Latency
        </h2>
        <table className="w-full border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2 text-left">METRICS</th>
              <th className="border px-4 py-2 text-left">VALUE</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-4 py-2">
                Average Latency (PRODUCTION)
              </td>
              <td className="border px-4 py-2">345.65ms</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">P99 Latency (PRODUCTION)</td>
              <td className="border px-4 py-2">61.16s</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">
                Rate Limit (Requests/5 Minute/IP)
              </td>
              <td className="border px-4 py-2">NA</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
