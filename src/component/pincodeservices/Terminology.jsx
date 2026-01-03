function Terminology() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-3">
        Common Used Terminologies
      </h1>

      <p className="text-gray-600 mb-6">
        This section explains commonly used terminologies to help you navigate
        Delhivery’s B2C API documentation with ease.
      </p>

      <div className="border rounded overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3 border">Terminology</th>
              <th className="p-3 border">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 border">Waybill</td>
              <td className="p-3 border">
                Unique tracking number for each shipment box.
              </td>
            </tr>
            <tr>
              <td className="p-3 border">Master Waybill</td>
              <td className="p-3 border">
                Parent waybill in a multi-piece shipment.
              </td>
            </tr>
            <tr>
              <td className="p-3 border">E-Waybill</td>
              <td className="p-3 border">
                Electronic document required for GST shipments above ₹50k.
              </td>
            </tr>
            <tr>
              <td className="p-3 border">Pickup Location</td>
              <td className="p-3 border">
                Client warehouse from where shipments are picked up.
              </td>
            </tr>
            <tr>
              <td className="p-3 border">API Token</td>
              <td className="p-3 border">
                Authentication token used to access Delhivery APIs.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}export default Terminology;   