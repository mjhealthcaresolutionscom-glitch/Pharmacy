"use client";

import { FaLocationDot } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import Image from "next/image";

const Page = () => {
  const hospital = {
    name: "City Care Hospital",
    address: "Kathmandu, Nepal",
    phone: "+977-1-4123456",
    email: "info@citycarehospital.com",
    coverImage:
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200",
  };

  return (
    <div className="min-h-screen bg-slate-100">
      
      {/* Background Image */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-sm border border-slate-200 shadow-sm">
        <img src={hospital.coverImage} className="w-full h-full object-cover object-center"/>

        {/* WHITE GRADIENT IMAGE OVERLAY */}
        <div className="absolute w-10/3 bg-green-700/60 inset-0"></div>
      </div>

      <div className="max-w-screen px-4 -mt-64 md:-mt-80 relative z-10">
        {/* HEADER */}
        <div className="p-6 flex flex-col md:flex-row gap-6 relative items-center min-h-64 md:min-h-80 -ml-5">
          <div className="flex-col space-y-2">
            <h1 className="text-4xl font-bold text-white tracking-tight">
              Pharmacy Assistance Induction
            </h1>

            <p className="text-gray-700 max-w-230 font-semibold text-xl">
               {hospital.name} is a modern healthcare institution located in {hospital.address}, 
                offering advanced medical services, emergency care, and specialized treatments with highly 
                experienced doctors.
            </p>
          </div>
        </div>

        {/* Profile */}
        <div className="-mx-4 w-auto">
          <div className="relative bg-white shadow-xl border border-slate-200 pt-24 pb-8">

            {/*  Curved part */}
            <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="absolute -top-39 left-1/2 -translate-x-1/2 w-210 h-40 z-0">
              <path fill="#ffffff" fill-opacity="1" d="M0 535,33,477,401,313.3C480,293,539,171,605,129C665.7,79,774,85,813,109.7C899,149,990,293,1049,315"></path>
            </svg>

            {/* Profile Image */}
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 z-10">
              <div className="w-36 h-36 rounded-full p-1.5 bg-white shadow-lg">
                <Image src="/images/profile/user-1.jpg"  alt="Operator Profile" width={144} height={144} className="w-full h-full object-cover rounded-full"/>
              </div>
            </div>

            {/* Profile Information */}
            <div className="relative z-10 text-center">

              <h2 className="text-2xl font-bold text-slate-800">
                {hospital.name}
              </h2>
              <p className="text-sm font-semibold mt-1">
                Pharmacy Administrator
              </p>


              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10 max-w-2xl mx-auto">

                {/* Address */}
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center">
                    <FaLocationDot size={18} />
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-slate-400">Location</p>
                    <p className="text-sm font-semibold text-slate-700">
                      {hospital.address}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center">
                    <FaPhone size={17} />
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-slate-400">Phone Number</p>
                    <p className="text-sm font-semibold text-slate-700">
                      {hospital.phone}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full  flex items-center justify-center">
                    <MdEmail size={19} />
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-slate-400">Email Address</p>
                    <p className="text-sm font-semibold text-slate-700">
                      {hospital.email}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
