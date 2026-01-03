import React, { useState } from "react";

export default function GenerateShippingLabel() {
  const [waybill, setWaybill] = useState("");
  const [pdf, setPdf] = useState(true);
  const [pdfSize, setPdfSize] = useState("A4");

  return (
    <div className="min-h-screen bg-gray-50 p-8 text-gray-800">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-blue-700">Generate Shipping Label</h1>
          <p className="text-sm text-gray-600 mt-1">
            This API is used to generate shipping labels against a waybill number.
          </p>
        </div>

        {/* Description */}
        <div className="text-sm text-gray-600 space-y-2">
          <ul className="list-disc ml-6 space-y-1">
            <li>
              A custom label can be created by setting the <b>pdf</b> parameter to false.
            </li>
            <li>
              If <b>pdf=true</b>, an S3 PDF link will be generated which cannot be customized.
            </li>
            <li>
              If <b>pdf=false</b>, response will be JSON that can be rendered into HTML.
            </li>
            <li>For size 8x11 (A4): <b>pdf_size=A4</b></li>
            <li>For size 4x6 (4R): <b>pdf_size=4R</b></li>
            <li>If pdf_size is not provided, label defaults to A4.</li>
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
                  <td className="p-3">Waybill number of the shipment</td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">pdf (Boolean)</td>
                  <td className="p-3">False</td>
                  <td className="p-3">
                    If true, generates S3 PDF link. If false, returns JSON response.
                  </td>
                </tr>
                <tr className="border-t">
                  <td className="p-3">pdf_size (String)</td>
                  <td className="p-3">False</td>
                  <td className="p-3">A4 (8x11) or 4R (4x6)</td>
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
                <td className="p-3">210.64ms</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">P99 Latency (Production)</td>
                <td className="p-3">61.78s</td>
              </tr>
              <tr className="border-t">
                <td className="p-3">Rate Limit (Requests / 5 Min / IP)</td>
                <td className="p-3">3000</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Form */}
        <div className="border-t pt-6 space-y-4">
          <h2 className="text-lg font-semibold">Generate Label</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Enter Waybill Number"
              value={waybill}
              onChange={(e) => setWaybill(e.target.value)}
              className="border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select
              value={pdfSize}
              onChange={(e) => setPdfSize(e.target.value)}
              className="border rounded-lg p-3"
            >
              <option value="A4">A4 (8x11)</option>
              <option value="4R">4R (4x6)</option>
            </select>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={pdf}
              onChange={(e) => setPdf(e.target.checked)}
            />
            Generate PDF label
          </label>

          <button
            disabled={!waybill}
            className="px-6 py-3 rounded-lg bg-blue-600 text-white disabled:bg-gray-300"
          >
            Generate Shipping Label
          </button>
        </div>
      </div>
    </div>
  );
}
