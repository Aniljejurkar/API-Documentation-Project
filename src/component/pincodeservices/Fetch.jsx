import React from "react";

export default function Fetch() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 text-gray-800">
      <div className="max-w-5xl mx-auto bg-white shadow rounded-lg p-6">

        {/* Breadcrumb */}
        <p className="text-sm text-gray-500 mb-4">
          Documents / <span className="text-blue-600">Fetch WayBill</span>
        </p>

        {/* Title */}
        <h1 className="text-2xl font-bold mb-2">Fetch WayBill</h1>
        <p className="text-sm text-gray-600 mb-6">
          This API is used to generate the bulk waybill list in advance, which can be stored and used in the order creation API.
        </p>

        {/* Description */}
        <ul className="list-disc pl-6 text-sm text-gray-700 space-y-2 mb-6">
          <li>
            The Bulk WayBill API generates waybills in bulk, which can be used during shipment manifestation or creation.
          </li>
          <li>
            Up to 10,000 waybills in a single request can be fetched using this API and can be stored in the database for later use.
          </li>
          <li>
            A maximum of 50,000 waybills can be fetched within a 5-minute window. Exceeding this limit will result in your IP being throttled.
          </li>
          <li>
            <b>Note:</b> Waybills are generated in batches of 25 at the backend. Using them immediately after fetching may occasionally
            result in errors, so we recommend storing them on your end and using them later during manifest creation.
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
                <td className="border px-4 py-2">count</td>
                <td className="border px-4 py-2">True</td>
                <td className="border px-4 py-2">
                  Number of waybills you want to fetch. Should not be more than 10,000.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Rate Limit */}
        <h2 className="text-lg font-semibold mb-3">Rate Limit and Latency</h2>
        <table className="w-full border border-gray-200 text-sm mb-10">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2 text-left">METRICS</th>
              <th className="border px-4 py-2 text-left">VALUE</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border px-4 py-2">Average Latency (PRODUCTION)</td>
              <td className="border px-4 py-2">129.84ms</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">P99 Latency (PRODUCTION)</td>
              <td className="border px-4 py-2">154.02ms</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Rate Limit (Requests/Minute/IP)</td>
              <td className="border px-4 py-2">5</td>
            </tr>
          </tbody>
        </table>

        {/* Fetch Single WayBill */}
        <h1 className="text-2xl font-bold mb-2">Fetch Single WayBill API</h1>
        <p className="text-sm text-gray-600 mb-6">
          Fetch waybill API helps to fetch a single waybill at a time, every time the API is hit.
        </p>

        {/* Single Waybill Description */}
        <ul className="list-disc pl-6 text-sm text-gray-700 space-y-2 mb-6">
          <li>The Fetch WayBill API generates a single waybill at a time.</li>
        </ul>

        {/* Single Waybill Parameters */}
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
                <td className="border px-4 py-2">token</td>
                <td className="border px-4 py-2">True</td>
                <td className="border px-4 py-2">
                  Pass the account token.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Single Waybill Rate Limit */}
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
              <td className="border px-4 py-2">69.84ms</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">P99 Latency (PRODUCTION)</td>
              <td className="border px-4 py-2">94.02ms</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Rate Limit (Requests/Minute/IP)</td>
              <td className="border px-4 py-2">750</td>
            </tr>
          </tbody>
        </table>

      </div>
    </div>
  );
}
