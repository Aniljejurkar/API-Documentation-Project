import React from "react";

export default function WebhookFunctionality() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 text-gray-800">
      <div className="max-w-6xl mx-auto bg-white shadow rounded-lg p-6">
        {/* Header */}
        <h1 className="text-2xl font-semibold mb-2">Webhook Functionality</h1>
        <p className="text-sm text-gray-600 mb-4">
          Webhooks provide Shipment Status Push and Document (POD, Seller
          Invoice, QC Image) Push.
        </p>

        {/* Intro */}
        <p className="text-sm mb-4">
          Webhook for Shipment Status Push and POD Push enables real-time shipment
          status updates and document sharing. These updates follow a standard
          JSON payload format. Once the webhook is configured, delivery updates
          are received in real time.
        </p>

        {/* Steps */}
        <h2 className="text-lg font-semibold mb-2">
          Prerequisites to enable a webhook
        </h2>
        <ol className="list-decimal list-inside text-sm space-y-2 mb-4">
          <li>
            Complete the Delhivery Webhook Requirement Document by providing your
            callback URL, authentication details, and supported events.
          </li>
          <li>
            Please note that Scan Push and Document Push are separate webhooks
            and cannot be combined into a single endpoint.
          </li>
          <li>
            Share the completed webhook requirement document with your account
            POC.
          </li>
        </ol>

        {/* Links */}
        <div className="text-sm text-blue-600 space-y-1 mb-6">
          <p className="font-medium text-gray-800">
            Scan Push Webhook Requirement Document
          </p>
          <p>Scan Push Webhook Requirement Document</p>
          <p>POD Webhook Requirement Document</p>
          <p>Seller Invoice Webhook Requirement Document</p>
          <p>QC Image Webhook Requirement Document</p>
        </div>

        {/* Key Points */}
        <h2 className="text-lg font-semibold mb-2">
          Key Points for Shipment Status Webhook
        </h2>
        <ul className="list-disc list-inside text-sm space-y-2 mb-6">
          <li>
            Shipment status updates are pushed in real time via the webhook.
          </li>
          <li>
            All status updates applied to an AWB are pushed in real time.
          </li>
          <li>
            Delhivery sends standard status codes and can also push custom payloads.
          </li>
        </ul>

        {/* Forward Shipment */}
        <h2 className="text-lg font-semibold mb-3">
          Forward Shipment Status
        </h2>
        <StatusTable
          rows={[
            ["UD", "Manifested", "Order created in the Delhivery system"],
            [
              "UD",
              "Not Picked",
              "Shipment not physically picked up from the client warehouse",
            ],
            ["UD", "In Transit", "Shipment is moving between cities"],
            [
              "UD",
              "Pending",
              "Shipment reached destination city but not dispatched",
            ],
            [
              "UD",
              "Dispatched",
              "Shipment dispatched for delivery to end customer",
            ],
            ["DL", "Delivered", "Shipment delivered to the end customer"],
          ]}
        />

        {/* Return Shipment */}
        <h2 className="text-lg font-semibold mt-6 mb-3">
          Return Shipment Status
        </h2>
        <StatusTable
          rows={[
            [
              "RT",
              "In Transit",
              "Return shipment is moving to origin",
            ],
            [
              "RT",
              "Pending",
              "Shipment reached origin DC but not dispatched",
            ],
            [
              "RT",
              "Dispatched",
              "Shipment dispatched for return delivery",
            ],
            ["DL", "RTO", "Shipment returned to origin"],
          ]}
        />

        {/* Reverse Shipment */}
        <h2 className="text-lg font-semibold mt-6 mb-3">
          Reverse Shipment Status
        </h2>
        <StatusTable
          rows={[
            ["PP", "Open", "Pickup request created"],
            ["PP", "Scheduled", "Pickup scheduled"],
            ["PP", "Dispatched", "FE out for pickup"],
            ["PU", "In Transit", "Shipment in transit to client"],
            ["PU", "Pending", "Shipment reached DC but not delivered"],
            ["PU", "Dispatched", "Shipment dispatched to client"],
            ["DL", "DTO", "Delivered to origin"],
            ["CN", "Cancelled", "Pickup cancelled"],
            ["CN", "Closed", "Pickup request closed"],
          ]}
        />
      </div>
    </div>
  );
}

function StatusTable({ rows }) {
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full border border-gray-200 text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2 text-left">STATUS TYPE</th>
            <th className="border px-4 py-2 text-left">STATUS</th>
            <th className="border px-4 py-2 text-left">DESCRIPTION</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              <td className="border px-4 py-2 font-medium">{row[0]}</td>
              <td className="border px-4 py-2">{row[1]}</td>
              <td className="border px-4 py-2">{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
