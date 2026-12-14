import React from "react";
// import { Footer } from "../components/dashboard/Footer";
import Pharmacy from '@/(DashboardLayout)/pharmacy/page';
const page = () => {
  return (
    <>
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12">
          <Pharmacy />  
          {/* <Footer /> */}
        </div>
      </div>
    </>
  );
};

export default page;
