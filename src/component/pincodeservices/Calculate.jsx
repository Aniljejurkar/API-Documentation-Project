import React, { useState } from "react";

export default function CalculateShippingCost() {
  const [form, setForm] = useState({
    md: "",
    cgm: "",
    o_pin: "",
    d_pin: "",
    ss: "",
    pt: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 text-gray-800">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-blue-700">Calculate Shipping Cost</h1>
          <p className="text-sm text-gray-600 mt-1">
            This API is used to calculate the Estimated Shipping Charges for the Shipments.
          </p>
        </div>

        {/* Info */}
        <p className="text-sm text-gray-600">
          • This API provides approximate values for shipping charges, which are subject to change.
        </p>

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
                  <td className="p-3">md (String)</td>
                  <td className="p-3">True</td>
                  <td className="p-3">Billing Mode of shipment (E = Express, S = Surface)</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">cgm (Integer)</td>
                  <td className="p-3">True</td>
                  <td className="p-3">Chargeable weight in grams (Default 0)</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">o_pin (Integer)</td>
                  <td className="p-3">True</td>
                  <td className="p-3">Origin city pincode (6 digit valid pin)</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">d_pin (Integer)</td>
                  <td className="p-3">True</td>
                  <td className="p-3">Destination city pincode (6 digit valid pin)</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">ss (String)</td>
                  <td className="p-3">True</td>
                  <td className="p-3">Status of shipment (Delivered, RTO, DTO)</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">pt (String)</td>
                  <td className="p-3">True</td>
                  <td className="p-3">Payment Type (Pre-paid, COD)</td>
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
                <td className="p-3">450.94ms</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">P99 Latency (Production)</td>
                <td className="p-3">61.14s</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">Rate Limit (Requests / 5 Min / IP)</td>
                <td className="p-3">50</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Form */}
        <div className="border-t pt-6 space-y-4">
          <h2 className="text-lg font-semibold">Calculate Cost</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="md" placeholder="Billing Mode (E / S)" onChange={handleChange} className="border p-3 rounded-lg" />
            <input name="cgm" placeholder="Chargeable Weight (grams)" onChange={handleChange} className="border p-3 rounded-lg" />
            <input name="o_pin" placeholder="Origin Pincode" onChange={handleChange} className="border p-3 rounded-lg" />
            <input name="d_pin" placeholder="Destination Pincode" onChange={handleChange} className="border p-3 rounded-lg" />
            <input name="ss" placeholder="Shipment Status" onChange={handleChange} className="border p-3 rounded-lg" />
            <input name="pt" placeholder="Payment Type" onChange={handleChange} className="border p-3 rounded-lg" />
          </div>

          <button className="px-6 py-3 rounded-lg bg-blue-600 text-white">
            Calculate Shipping Cost
          </button>
        </div>
      </div>
    </div>
  );
}
