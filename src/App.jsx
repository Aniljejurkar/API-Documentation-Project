import { Routes, Route } from "react-router-dom";
import Home from "./component/home/Home";
import TopNav from "./component/topnav/Topnav";
import AboutPage from "./pages/aboutPage";
import Pincodeservices from "./component/about/Pincodeservices";
import Fetch_WayBill from "./component/about/Fetch_WayBill";



function App() {
  return (
    <>
      <TopNav/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/b2c-documentation" element={<AboutPage/>} />
        <Route path="/pincode-serviceability" element={<Pincodeservices/>} />
        <Route path="/fetch-waybill" element={<Fetch_WayBill />} />
       </Routes>
    </>
  );
}

export default App;
