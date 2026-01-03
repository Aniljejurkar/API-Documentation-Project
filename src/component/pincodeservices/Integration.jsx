export default function Integration() {
  return (
    <div className="max-w-5xl p-8 text-gray-800">

      {/* Title */}
      <h1 className="text-2xl font-bold mb-2">
        Steps of Integration for B2C Shipments
      </h1>

      <p className="text-sm text-gray-600 mb-6">
        This guide outlines the steps to integrate with Delhivery’s B2C API for
        efficient logistics management.
      </p>

      <hr className="mb-6" />

      <ol className="list-decimal ml-6 space-y-5 text-sm leading-relaxed">

        <li>
          <strong>API Keys</strong>
          <p className="mt-1 text-gray-700">
            Obtain your API key either from your Delhivery account point of
            contact (POC) or by logging into the One Panel. Navigate to:
            <span className="block mt-1 text-blue-700">
              Settings → API Setup → Existing API Token → View/Copy
            </span>
          </p>
        </li>

        <li>
          <strong>Fetch Waybill</strong>
          <p className="mt-1 text-gray-700">
            Use the <strong>Bulk Waybill API</strong> to fetch waybill numbers in
            advance, required only where order creation is required with
            pre-assigned waybills.
          </p>
        </li>

        <li>
          <strong>Serviceability and TAT</strong>
          <p className="mt-1 text-gray-700">
            Before creating shipments, check the serviceability of the pincode
            using the <strong>Pincode Serviceability API</strong>. Use the
            <strong> TAT API</strong> to get the estimated TAT between the origin
            and destination pincode pair.
          </p>
        </li>

        <li>
          <strong>Warehouse Setup</strong>
          <p className="mt-1 text-gray-700">
            Register your warehouse or pickup location using the
            <strong> Warehouse Creation API</strong>. For any updates, use the
            <strong> Warehouse Updation API</strong>.
          </p>
        </li>

        <li>
          <strong>Shipping Cost Calculation</strong>
          <p className="mt-1 text-gray-700">
            Get the estimated shipping charges using the
            <strong> Shipping Cost API</strong>.
          </p>
        </li>

        <li>
          <strong>Shipment Creation</strong>
          <p className="mt-1 text-gray-700">
            Create the shipments using the
            <strong> Shipment Creation API</strong>.
          </p>
        </li>

        <li>
          <strong>Shipment Update and Cancellation</strong>
          <p className="mt-1 text-gray-700">
            If needed, update shipment details using the
            <strong> Shipment Update API</strong>. To cancel the shipment, use
            the <strong> Shipment Cancellation API</strong> before the shipment
            is dispatched.
          </p>
        </li>

        <li>
          <strong>Pickup Request Creation</strong>
          <p className="mt-1 text-gray-700">
            Create a pickup request for the Delhivery operations team using the
            <strong> PUD Creation API</strong>.
          </p>
        </li>

        <li>
          <strong>Shipping Label Generation</strong>
          <p className="mt-1 text-gray-700">
            Generate a shipping label using the
            <strong> Shipping Label API</strong>.
          </p>
        </li>

        <li>
          <strong>Shipment Tracking</strong>
          <p className="mt-1 text-gray-700">
            Track the shipment status using the
            <strong> Track API</strong>.
          </p>
        </li>

        <li>
          <strong>Download Document</strong>
          <p className="mt-1 text-gray-700">
            Download the relevant documents using the
            <strong> Document Download API</strong>, like PODs, QC images, etc.
          </p>
        </li>

      </ol>

    </div>
  );
}
