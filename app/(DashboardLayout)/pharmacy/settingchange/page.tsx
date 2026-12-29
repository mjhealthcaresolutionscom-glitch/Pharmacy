"use client";
import {SettingSidebar} from "./settingSidebar";
import RequiredField from "../../../components/requiredField";
import { useState } from "react";
import { FieldInputText } from "./fieldsInput";

const Setting = () => {
        const [borderActive, setBorderActive] = useState(null);
    
    return(
        <>
            <h1 className="font-bold text-lg">Settings</h1>
            <div className="w-full border border-gray-300 my-3"></div>

            <div className="flex border border-gray-100 my-5">
                <SettingSidebar />

                <div className="w-full mx-5">
                    <div>    
                        <div className="w-full mx-5">
                            <h1 className="text-xl ">Basic Information</h1>
                            <div className="border border-gray-300 my-3 w-full"></div>
                        </div>

                        {/* prifile Image */}
                        <div className="flex justify-center gap-30 mx-5">
                            <img src="/images/profile/user-2.jpg" alt="profile" className="w-30 h-30 rounded-full" />
                        </div>

                        
                    </div>  

                    {/* Personal Details */}
                    <div className="pt-5 mt-5 grid grid-cols-3 gap-10">

                        {/* Personal Details */}
                        <div className="flex flex-col items-center gap-1 justify-center">
                            <p className="flex items-center gap-1">Name <RequiredField /> </p>
                            <FieldInputText placeholder="Enter your name" defaultValue="Akhilesh Bhatt" disabled="true" />
                        </div>

                            {/* email */}
                            <div className="flex flex-col items-center gap-1 justify-center">
                                <p className="flex items-center gap-1">Email <RequiredField /> </p>
                                <FieldInputText placeholder="Email"/>
                            </div>

                            {/* Permitted Category */}
                            <div className="flex flex-col items-center gap-1 justify-center">
                                <p className="flex items-center gap-1">Permitted Category <RequiredField /> </p>
                                <FieldInputText placeholder="Permitted Category"/>
                            </div>

                            {/* Narcotics Number */}
                            <div className="flex flex-col items-center gap-1 justify-center">
                                <p className="flex items-center gap-1">Narcotics Number <RequiredField /> </p>
                                <FieldInputText placeholder="Narcotics Number"/>
                            </div>

                            {/* Website */}
                            <div className="flex flex-col items-center gap-1 justify-center">
                                <p className="flex items-center gap-1">Website <RequiredField /> </p>
                                <FieldInputText placeholder="Website"/>
                            </div>


                            {/* Registration Details */}

                            {/* Regiatration number */}
                            <div className="flex flex-col items-center gap-1 justify-center">
                                <p className="flex items-center gap-1">Registration Number <RequiredField /> </p>
                                <FieldInputText placeholder="Registration Number"/>
                            </div>

                            {/* Permitted Category */}
                            <div className="flex flex-col items-center gap-1 justify-center">
                                <p className="flex items-center gap-1">Registration Date <RequiredField /> </p>
                                <FieldInputText placeholder="Registration Date"/>
                            </div>

                            {/* Narcotics Number */}
                            <div className="flex flex-col items-center gap-1 justify-center">
                                <p className="flex items-center gap-1"> Tax ID <RequiredField /> </p>
                                <FieldInputText placeholder="Narcotics number"/>
                            </div>

                            {/* Website */}
                            <div className="flex flex-col items-center gap-1 justify-center">
                                <p className="flex items-center gap-1">Tax ID Number <RequiredField /> </p>
                                <FieldInputText placeholder="Website"/>
                            </div>

                            {/* Reg. Country */}
                            <div className="flex flex-col items-center gap-1 justify-center">
                                <p className="flex items-center gap-1">Registered County <RequiredField /> </p>
                                <FieldInputText placeholder="Country"/>
                            </div>

                            {/* Office Address */}
                            <div className="flex flex-col items-center gap-1 justify-center">
                                <p className="flex items-center gap-1"> Office Address <RequiredField /> </p>
                                <FieldInputText placeholder="Office Address"/>
                            </div>
                    </div>

                </div>
            </div>

        </>
    );
}
export default Setting;