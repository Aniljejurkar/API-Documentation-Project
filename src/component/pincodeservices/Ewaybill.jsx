import React, { useState } from "react";

export default function ShipmentCancellation() {
  const [waybill, setWaybill] = useState("");
  const [confirm, setConfirm] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 p-8 text-gray-800">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-blue-700">Shipment Cancellation</h1>
          <p className="text-sm text-gray-600 mt-1">
            This API allows to cancel the shipment.
          </p>
        </div>

        {/* Rules */}
        <div className="space-y-4 text-sm">
          <ul className="list-disc ml-6 space-y-2">
            <li>Shipment cancellation is allowed only on limited package status.</li>
          </ul>

          <div className="space-y-3">
            <p className="font-semibold">1. Forward Shipment (COD / Prepaid)</p>
            <ul className="list-disc ml-6">
              <li>Manifested</li>
              <li>In Transit</li>
              <li>Pending</li>
            </ul>

            <p className="font-semibold">2. RVP Shipment (Pickup)</p>
            <ul className="list-disc ml-6">
              <li>Scheduled</li>
            </ul>

            <p className="font-semibold">3. REPL Shipment</p>
            <ul className="list-disc ml-6">
              <li>Manifested</li>
              <li>In Transit</li>
              <li>Pending</li>
            </ul>
          </div>

          <div className="space-y-2 text-gray-600">
            <p>• If a manifested shipment is canceled before pickup, status remains <b>Manifested</b> with <b>UD</b>.</p>
            <p>• If shipment in transit or pending is canceled, status becomes <b>RT</b> (Return to Origin).</p>
            <p>• If scheduled shipment is canceled, status updates to <b>CN</b> (Cancellation).</p>
          </div>
        </div>

        {/* Parameters Table */}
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
                  <td className="p-3">Waybill number of the shipment</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">cancellation (String)</td>
                  <td className="p-3">True</td>
                  <td className="p-3">This key must be passed as true to cancel a shipment</td>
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
                <td className="p-3">153.43ms</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">P99 Latency (Production)</td>
                <td className="p-3">318ms</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">Rate Limit (Requests / 5 Min / IP)</td>
                <td className="p-3">NA</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Cancellation Form */}
        <div className="border-t pt-6 space-y-4">
          <h2 className="text-lg font-semibold">Cancel Shipment</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Enter Waybill Number"
              value={waybill}
              onChange={(e) => setWaybill(e.target.value)}
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={confirm}
                onChange={(e) => setConfirm(e.target.checked)}
              />
              Confirm cancellation
            </label>
          </div>

          <button
            disabled={!waybill || !confirm}
            className="px-6 py-3 rounded-lg bg-blue-600 text-white disabled:bg-gray-300"
          >
            Cancel Shipment
          </button>
        </div>
      </div>
    </div>
  );
}
