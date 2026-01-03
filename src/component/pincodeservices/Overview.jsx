function Overview() {
  return (
    <>
      

      {/* Title */}
      <h1 className="text-2xl font-bold mb-2">Overview</h1>

      <p className="text-sm text-gray-600 mb-6">
        This section provides an overview of the Delhivery B2C API, enabling
        seamless integration for business-to-consumer logistics solutions.
      </p>

      <hr className="mb-6" />

      {/* Intro */}
      <p className="text-sm mb-4">
        <strong>
          Welcome to the Delhivery B2C Transportation API Documentation!
        </strong>
        <br />
        Our API suite is designed to provide businesses with reliable, efficient
        logistics solutions for consumer deliveries. With our APIs, you can
        integrate directly with Delhivery&apos;s platform to manage your entire
        shipping process—from order placement to delivery.
      </p>

      {/* Process Overview */}
      <h2 className="text-lg font-semibold mt-6 mb-2">
        Delhivery Transportation Process Overview
      </h2>

      <p className="text-sm mb-3">
        Our logistics process for B2C shipments includes First-mile pickup,
        Mid-Mile connectivity, and Last-mile delivery:
      </p>

      <ul className="list-disc ml-6 text-sm space-y-2 mb-6">
        <li>
          <strong>First-Mile Pickup:</strong> We collect shipments from your
          warehouse or designated location, ensuring timely pickups to initiate
          the delivery process.
        </li>
        <li>
          <strong>Mid-Mile Connectivity:</strong> Shipments are transported
          through Delhivery’s network to our distribution centers for sorting
          and consolidation, optimizing routes for cost-effective delivery.
        </li>
        <li>
          <strong>Last-Mile Delivery:</strong> The shipment is delivered to the
          consumer&apos;s doorstep via our extensive delivery network, ensuring
          fast and secure delivery.
        </li>
      </ul>

      {/* Who Can Use */}
      <h2 className="text-lg font-semibold mb-2">Who Can Use The APIs?</h2>

      <p className="text-sm mb-6">
        These APIs are tailored for e-commerce platforms, retailers, and
        businesses that need efficient and automated management of consumer
        deliveries. They are ideal for businesses handling high volumes of
        shipments across various regions.
      </p>

      {/* Why Use */}
      <h2 className="text-lg font-semibold mb-2">
        Why Use Delhivery B2C APIs?
      </h2>

      <ol className="list-decimal ml-6 text-sm space-y-2 mb-6">
        <li>
          <strong>Interoperability:</strong> Seamless data exchange between
          systems, regardless of the technology used.
        </li>
        <li>
          <strong>Efficiency:</strong> Automated processes that reduce manual
          work and improve overall efficiency.
        </li>
        <li>
          <strong>Scalability:</strong> Capable of handling increased shipment
          volumes without major infrastructure changes.
        </li>
        <li>
          <strong>Flexibility:</strong> Easily adaptable to changing business
          needs and processes.
        </li>
        <li>
          <strong>Cost-Effectiveness:</strong> Reduced development costs through
          reusable services.
        </li>
        <li>
          <strong>Security:</strong> Strong authentication and data protection
          protocols for secure operations.
        </li>
        <li>
          <strong>End-to-End Solutions:</strong> Coverage of the entire logistics
          journey, from pickup to delivery.
        </li>
      </ol>

      {/* What to Expect */}
      <h2 className="text-lg font-semibold mb-2">
        What to Expect in This Document?
      </h2>

      <p className="text-sm mb-3">
        This documentation provides a complete guide to integrating with
        Delhivery B2C APIs, including:
      </p>

      <ul className="list-disc ml-6 text-sm space-y-2">
        <li>
          <strong>Terminology:</strong> Definitions of key terms related to B2C
          logistics.
        </li>
        <li>
          <strong>Integration Steps:</strong> A step-by-step guide to integrating
          the APIs with your system.
        </li>
        <li>
          <strong>Key APIs:</strong> Detailed descriptions of available APIs,
          including shipment creation, tracking, and delivery endpoints.
        </li>
      </ul>

   

    </>
  );
}
export default Overview;