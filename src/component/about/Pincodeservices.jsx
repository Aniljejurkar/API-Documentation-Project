
import { useState } from "react";

import Terminology from "../pincodeservices/Terminology";
import Lifecycle from "../pincodeservices/Lifecycle";
import Integration from "../pincodeservices/Integration";
import Serviceability from "../pincodeservices/Serviceability";
import Expected from "../pincodeservices/Expected";
import Fetch from "../pincodeservices/Fetch";
import Shipment from "../pincodeservices/Shipment";
import Updation from "../pincodeservices/updation";
import Cancelation from "../pincodeservices/Cancelation";
import Ewaybill from "../pincodeservices/Ewaybill"; 
import Tracking from "../pincodeservices/Tracking";
import Calculate from "../pincodeservices/Calculate";
import Generate from "../pincodeservices/Generate";
import Pickup from "../pincodeservices/Pickup";
import Client from "../pincodeservices/Client";
import Warehouse from "../pincodeservices/Warehouse";
import Webhook from "../pincodeservices/Webhook";
import React from "react";
import RVP from "../pincodeservices/RVP";
import Downloada from "../pincodeservices/Dounloda";
import OverviewFetch from "../Fetch_WayBill/OverviewFetch";







export default function Pincodeservices() {
  const [activePage, setActivePage] = useState("overview");

  const menu = [
    { id: "overview", label: "Overview" },
    { id: "terminology", label: "Common Used Terminologies" },
    { id: "lifecycle", label: "Package Lifecycle" },
     { id: "integration", label: "Steps of Integration " },
    { id: "serviceability", label: "B2C Pincode Serviceability" },
    {id: "api", label: "Expected TAT API" },
    {id: "wayBill", label: "Fetch WayBill" },
    {id:"shipment", label:"Shipment Creation API" },
    {id:"updation", label:"Shipment Updation API" },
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
        {activePage === "terminology" && <Terminology />}
        {activePage === "lifecycle" && <Lifecycle />}
        {activePage === "integration" && <Integration />}
       {activePage === "serviceability" && <Serviceability />}
       {activePage === "api" && <Expected />}
       {activePage === "wayBill" && <Fetch />}
       {activePage === "shipment" && <Shipment />}
       {activePage === "updation" && <Updation />}
       {activePage === "cancelation" && <Cancelation />}
       {activePage === "ewaybill" && <Ewaybill />}
       {activePage === "tracking" && <Tracking />}
       {activePage === "calculate" && <Calculate />}
       {activePage === "generate" && <Generate />}
       {activePage === "pickup" && <Pickup />}
       {activePage === "client" && <Client />}
       {activePage === "warehouse" && <Warehouse />}
       {activePage === "webhook" && <Webhook/>}
       {activePage === "rVP" && <RVP />}
       {activePage === "download" && <Downloada />}
      </main>
    </div>
  );
}
