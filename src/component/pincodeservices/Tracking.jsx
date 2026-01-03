import React, { useState } from "react";

export default function ShipmentTracking() {
  const [waybills, setWaybills] = useState("");
  const [orderId, setOrderId] = useState("");

  return (
    <div className="min-h-screen bg-gray-50 p-8 text-gray-800">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-blue-700">Shipment Tracking</h1>
          <p className="text-sm text-gray-600 mt-1">
            The API provides the current status and detailed history of scans applied to the shipment.
          </p>
        </div>

        {/* Description */}
        <div className="text-sm space-y-2">
          <ul className="list-disc ml-6 space-y-1">
            <li>
              The track API takes input as either waybill number or order ID, and returns all the details of the scans applied on the shipment.
            </li>
            <li>Track up to 50 waybills (comma-separated) with a single request.</li>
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
                  <td className="p-3">waybill (String)</td>
                  <td className="p-3">True</td>
                  <td className="p-3">Waybill Number</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">ref_ids (String)</td>
                  <td className="p-3">False</td>
                  <td className="p-3">Order ID</td>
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
                <td className="p-3">130.31ms</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">P99 Latency (Production)</td>
                <td className="p-3">529.15ms</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">Rate Limit (Requests / 5 Min / IP)</td>
                <td className="p-3">750</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Tracking Form */}
        <div className="border-t pt-6 space-y-4">
          <h2 className="text-lg font-semibold">Track Shipment</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Enter Waybill Numbers (comma separated)"
              value={waybills}
              onChange={(e) => setWaybills(e.target.value)}
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Enter Order ID (optional)"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            disabled={!waybills && !orderId}
            className="px-6 py-3 rounded-lg bg-blue-600 text-white disabled:bg-gray-300"
          >
            Track Shipment
          </button>
        </div>
      </div>
    </div>
  );
}
