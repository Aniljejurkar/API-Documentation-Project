import React from "react";

export default function Expected() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 text-gray-800">
      <div className="max-w-5xl mx-auto bg-white shadow rounded-lg p-6">

        {/* Breadcrumb */}
        <p className="text-sm text-gray-500 mb-4">
          Documents / B2C / <span className="text-blue-600">Expected TAT API</span>
        </p>

        {/* Title */}
        <h1 className="text-2xl font-bold mb-2">Expected TAT API</h1>
        <p className="text-sm text-gray-600 mb-6">
          This API provides the estimated TAT between the origin and destination pin code.
        </p>

        {/* Description */}
        <ul className="list-disc pl-6 text-sm text-gray-700 space-y-2 mb-6">
          <li>
            This API lets you query for TAT by providing the origin and destination PIN before an order is placed.
            This will provide the number of days in response.
          </li>
          <li>The TAT begins from the moment the shipment is handed over to Delhivery.</li>
          <li>
            The TAT provided is determined by the current network performance and may vary based on persistent
            delays in certain lanes.
          </li>
          <li>
            Different lanes may have unique cutoffs, which can affect expected delivery times.
          </li>
          <li>
            If the expected delivery date falls on a holiday or Sunday, it will be adjusted to the next non-holiday.
          </li>
        </ul>

        {/* Parameters */}
        <h2 className="text-lg font-semibold mb-3">Parameters</h2>
        <div className="overflow-x-auto mb-8">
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
                <td className="border px-4 py-2">origin_pin</td>
                <td className="border px-4 py-2">True</td>
                <td className="border px-4 py-2">
                  The pin code of the shipment’s origin location.
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2">destination_pin</td>
                <td className="border px-4 py-2">True</td>
                <td className="border px-4 py-2">
                  The pin code of the shipment’s destination location.
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2">mot</td>
                <td className="border px-4 py-2">True</td>
                <td className="border px-4 py-2">
                  Mode of Transport: <b>S</b> for Surface, <b>E</b> for Express, <b>N</b> for NDD (Next Day Delivery).
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2">pt</td>
                <td className="border px-4 py-2">False</td>
                <td className="border px-4 py-2">
                  Product Type: B2B, B2C, or empty (defaults to B2C if not provided).
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2">expected_pickup_date</td>
                <td className="border px-4 py-2">False</td>
                <td className="border px-4 py-2">
                  Datetime when pickup will be done. Based on this date, the response will show
                  an expected delivery date considering the TAT and holidays in between.
                  <br />
                  <span className="text-gray-500">
                    Format: YYYY-MM-DD HH:mm
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Rate Limit */}
        <h2 className="text-lg font-semibold mb-3">Rate Limit and Latency</h2>
        <table className="w-full border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2 text-left">METRICS</th>
              <th className="border px-4 py-2 text-left">VALUE</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-4 py-2">Average Latency (PRODUCTION)</td>
              <td className="border px-4 py-2">158.41ms</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">P99 Latency (PRODUCTION)</td>
              <td className="border px-4 py-2">366.49ms</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Rate Limit (Requests/5 Minute/IP)</td>
              <td className="border px-4 py-2">750</td>
            </tr>
          </tbody>
        </table>

      </div>
    </div>
  );
}
