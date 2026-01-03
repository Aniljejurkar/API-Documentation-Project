
import { useState } from "react";
import OverviewFetch from "../Fetch_WayBill/OverviewFetch";
import Common_Fetch from "../Fetch_WayBill/Common_Fetch";
import Lifecycle_Fetch from "../Fetch_WayBill/Lifecycle_Fetch";
import Steps_Fetch from "../Fetch_WayBill/Steps_Fetch";
import Expected_Fetch from "../Fetch_WayBill/Expected_Fetch";
import FetchWayBill_Fetch from "../Fetch_WayBill/FetchWayBill_Fetch";











export default function Fetch_WayBill() {
  const [activePage, setActivePage] = useState("overview");

  const menu = [
    { id: "overview", label: "Overview" },
    { id: "terminology", label: "Common Used Terminologies" },
    { id: "lifecycle", label: "Package Lifecycle" },
     { id: "integration", label: "Steps of Integration " },
    { id: "serviceability", label: "B2C Pincode Serviceability" },
    {id: "api", label: "Expected TAT API" },
    {id: "wayBill", label: "Fetch WayBill" },
    {id:"shipment", label:"Shipment Creation" },
    {id:"updation", label:"Shipment Updation" },
    {id:"cancelation", label:"Shipment Cancelation API" },
    {id:"ewaybill", label:"Ewaybill Management" },
    {id:"tracking", label:"Shipment Tracking API" },
    {id:"calculate", label:"Calculate Shipping Cost" },
    {id:"generate", label:"Generate Shipping Label" },
    {id:"pickup", label:"Pickup Request Creation" },
    {id:"client", label:"Client Warehouse Creation" },
    {id:"warehouse", label:"Client Warehouse Updation" },
    {id:"webhook", label:"Webhook Functionality"},
    {id:"rVP", label:"RVP QC 3.0" },
    {id:"download", label:"Download Document API" },
    {id:"nDR", label:"NDR API" },
    {id:"Frequently Asked Questions (FAQ)"}
   

  ];

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r overflow-y-auto">
        <div className="p-4 font-bold text-xl border-b">DELHIVERY</div>

        <div className="p-4 text-sm text-gray-500">Introduction</div>

        <ul className="space-y-1 px-2">
          {menu.map((item) => (
            <li
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`px-3 py-2 rounded cursor-pointer flex items-center gap-2
                ${
                  activePage === item.id
                    ? "bg-blue-100 text-blue-700 font-medium"
                    : "hover:bg-gray-100"
                }`}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </aside>

      {/* Content */}
      <main className="flex-1 p-8 overflow-y-auto bg-white">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-400 mb-4">
          Documents &gt; B2C &gt;{" "}
          <span className="text-gray-700 capitalize">{activePage}</span>
        </div>

        {activePage === "overview" && <OverviewFetch />}
        {activePage === "terminology" && <Common_Fetch />}
       {activePage === "lifecycle" && <Lifecycle_Fetch/>}
       {activePage === "integration" && <Steps_Fetch/>}
       {activePage === "serviceability" && <Pincode_Fetch/>}
       {activePage === "api" && <Expected_Fetch/>}
       {activePage === "wayBill" && <FetchWayBill_Fetch />}

      
      </main>
    </div>
  );
}
