// import React from "react";

// export default function Serviceability() {
//   return (
//     <div className="min-h-screen bg-gray-50 p-6 text-gray-800">
//       <div className="max-w-7xl mx-auto space-y-10">

//         {/* Header */}
//         <div>
//           <h1 className="text-2xl font-semibold">B2C Pincode Serviceability</h1>
//           <p className="text-sm text-gray-600 mt-2">
//             This API provides the serviceability of the consignee's pin code.
//           </p>
//         </div>

//         {/* B2C API Section */}
//         <section className="bg-white rounded-lg border p-6">
//           <p className="text-sm mb-4">
//             This API will provide visibility on whether a Pincode is serviceable or not.
//           </p>

//           {/* Parameters */}
//           <h2 className="font-semibold mb-2">Parameters</h2>
//           <table className="w-full border text-sm mb-6">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="border px-3 py-2 text-left">Parameter</th>
//                 <th className="border px-3 py-2">Mandatory</th>
//                 <th className="border px-3 py-2 text-left">Description</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td className="border px-3 py-2">filter_codes</td>
//                 <td className="border px-3 py-2 text-center">False</td>
//                 <td className="border px-3 py-2">
//                   Pincodes for which the serviceability needs to be checked, pass one pincode at a time.
//                 </td>
//               </tr>
//             </tbody>
//           </table>

//           {/* Rate Limit */}
//           <h2 className="font-semibold mb-2">Rate Limit and Latency</h2>
//           <table className="w-full border text-sm">
//             <tbody>
//               <tr>
//                 <td className="border px-3 py-2">Average Latency (Production)</td>
//                 <td className="border px-3 py-2">86.02 ms</td>
//               </tr>
//               <tr>
//                 <td className="border px-3 py-2">P99 Latency (Production)</td>
//                 <td className="border px-3 py-2">98.22 ms</td>
//               </tr>
//               <tr>
//                 <td className="border px-3 py-2">Rate Limit (Req/Min/IP)</td>
//                 <td className="border px-3 py-2">4500</td>
//               </tr>
//             </tbody>
//           </table>

//           {/* Request Box */}
//           <div className="mt-6 bg-black text-green-400 text-sm p-4 rounded">
//             <pre>
// curl --request GET \
// --url https://track.delhivery.com/api/pincode/{`{pincode}`} \
// --header 'Authorization: Token xxxxxxxxx'
//             </pre>
//           </div>

//           {/* URLs */}
//           <div className="mt-4 space-y-2 text-sm">
//             <p>
//               <strong>Test URL:</strong>{" "}
//               <span className="text-blue-600">
//                 https://staging-express.delhivery.com/api/pincode
//               </span>
//             </p>
//             <p>
//               <strong>Production URL:</strong>{" "}
//               <span className="text-blue-600">
//                 https://track.delhivery.com/api/pincode
//               </span>
//             </p>
//           </div>
//         </section>

//         {/* Heavy Product API Section */}
//         <section className="bg-white rounded-lg border p-6">
//           <h2 className="text-xl font-semibold mb-2">
//             Heavy Product Type Pincode Serviceability API
//           </h2>
//           <p className="text-sm mb-4">
//             This API provides the serviceability of the pincode for heavy shipments.
//           </p>

//           {/* Parameters */}
//           <h3 className="font-semibold mb-2">Parameters</h3>
//           <table className="w-full border text-sm mb-6">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="border px-3 py-2 text-left">Parameter</th>
//                 <th className="border px-3 py-2">Mandatory</th>
//                 <th className="border px-3 py-2 text-left">Description</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td className="border px-3 py-2">pincode</td>
//                 <td className="border px-3 py-2 text-center">True</td>
//                 <td className="border px-3 py-2">
//                   Pincode for which serviceability needs to be checked.
//                 </td>
//               </tr>
//               <tr>
//                 <td className="border px-3 py-2">product_type</td>
//                 <td className="border px-3 py-2 text-center">True</td>
//                 <td className="border px-3 py-2">
//                   Product type of the account (Heavy).
//                 </td>
//               </tr>
//             </tbody>
//           </table>

//           {/* Rate Limit */}
//           <h3 className="font-semibold mb-2">Rate Limit and Latency</h3>
//           <table className="w-full border text-sm">
//             <tbody>
//               <tr>
//                 <td className="border px-3 py-2">Average Latency</td>
//                 <td className="border px-3 py-2">75.89 ms</td>
//               </tr>
//               <tr>
//                 <td className="border px-3 py-2">P99 Latency</td>
//                 <td className="border px-3 py-2">77.77 ms</td>
//               </tr>
//               <tr>
//                 <td className="border px-3 py-2">Rate Limit</td>
//                 <td className="border px-3 py-2">3000</td>
//               </tr>
//             </tbody>
//           </table>

//           {/* Request Box */}
//           <div className="mt-6 bg-black text-green-400 text-sm p-4 rounded">
//             <pre>
// curl --request GET \
// --url https://track.delhivery.com/api/heavy/serviceability/{`{pincode}`} \
// --header 'Authorization: Token xxxxxxxxx'
//             </pre>
//           </div>
//         </section>

//       </div>
//     </div>
//   );
// }


import React from "react";

export default function Serviceability() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 text-gray-800">
      <div className="max-w-5xl mx-auto bg-white shadow rounded-lg p-6">

        {/* Breadcrumb */}
        <p className="text-sm text-gray-500 mb-4">
          Documents / B2C / <span className="text-blue-600">B2C Pincode Serviceability</span>
        </p>

        {/* Title */}
        <h1 className="text-2xl font-bold mb-2">B2C Pincode Serviceability</h1>
        <p className="text-sm text-gray-600 mb-6">
          This API provides the serviceability of the consignee’s pin code.
        </p>

        {/* Description */}
        <ul className="list-disc pl-6 text-sm text-gray-700 space-y-2 mb-6">
          <li>This API will provide visibility on whether a Pincode is serviceable or not.</li>
          <li>If any pin code is serviceable only the order creation or any further API needs to be booked.</li>
          <li>If the API response is an empty list, the pincode is non-serviceable (NSZ).</li>
          <li>If the pin code is not passed, the API returns both serviceable and embargoed pincodes.</li>
          <li>
            In the response, remark as <b>“Embargo”</b> indicates temporary NSZ, while a blank remark means
            the pincode is serviceable.
          </li>
        </ul>

        {/* Parameters Table */}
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
                <td className="border px-4 py-2">filter_codes</td>
                <td className="border px-4 py-2">False</td>
                <td className="border px-4 py-2">
                  Pincodes for which the serviceability needs to be checked, pass one pincode at a time.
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
              <td className="border px-4 py-2">86.02ms</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">P99 Latency (PRODUCTION)</td>
              <td className="border px-4 py-2">98.22ms</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Rate Limit (Requests/Minute/IP)</td>
              <td className="border px-4 py-2">4500</td>
            </tr>
          </tbody>
        </table>

        {/* Heavy Product Section */}
        <h1 className="text-2xl font-bold mb-2">
          Heavy Product Type Pincode Serviceability API
        </h1>
        <p className="text-sm text-gray-600 mb-4">
          This API provides the serviceability of the pincode for heavy shipments.
        </p>

        <ul className="list-disc pl-6 text-sm text-gray-700 space-y-2 mb-6">
          <li>
            The Heavy pincode serviceability API is used to validate whether the pincodes are serviceable
            for clients having product type Heavy.
          </li>
          <li>
            “NSZ” response for a PIN code would mean that the PIN code is not serviceable.
          </li>
          <li>
            The payment_type in the response indicates whether the Pincode is serviceable or not for that
            payment mode.
          </li>
        </ul>

        {/* Heavy Parameters */}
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
                <td className="border px-4 py-2">pincode</td>
                <td className="border px-4 py-2">True</td>
                <td className="border px-4 py-2">
                  Pincode for which the serviceability needs to be checked, pass one pincode at a time.
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2">product_type</td>
                <td className="border px-4 py-2">True</td>
                <td className="border px-4 py-2">
                  Product type stands for the Product Type of the account, pass <b>Heavy</b>.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Heavy Rate Limit */}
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
              <td className="border px-4 py-2">75.89ms</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">P99 Latency (PRODUCTION)</td>
              <td className="border px-4 py-2">77.77ms</td>
            </tr>
            <tr>
              <td className="border px-4 py-2">Rate Limit (Requests/Minute/IP)</td>
              <td className="border px-4 py-2">3000</td>
            </tr>
          </tbody>
        </table>

      </div>
    </div>
  );
}
