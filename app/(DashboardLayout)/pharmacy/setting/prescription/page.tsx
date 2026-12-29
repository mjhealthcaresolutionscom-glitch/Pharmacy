"use client";

import { useState } from "react";
import { SettingSidebar } from "../settingSidebar";
import ToggleSwitch from "../togglebutton";

const Prescription = () => {
    const [autoRefill, setAutoRefill] = useState(true);
    const [genericSubstitution, setGenericSubstitution] = useState(true);

    return (
        <>
            <h1 className="font-bold text-lg">
                Settings
            </h1>

            <div className="my-3 w-full border-t border-gray-300" />

            <div className="my-5 flex border border-gray-100">
                <SettingSidebar />

                <div className="mx-5 w-full min-w-0">

                    <div className="pt-5 mt-5">
                        <h1 className="text-xl font-bold leading-tight text-gray-600">
                            Prescription Preferences
                        </h1>

                        <div className="mt-4 border-t border-gray-300" />
                    </div>

                    <div className="grid grid-cols-1 gap-x-6 gap-y-8 py-6 lg:grid-cols-2">

                        {/* Default Prescription Duration */}
                        <div className="flex items-center justify-between gap-5">
                            <label className="text-sm text-gray-600">
                                Default Prescription Duration
                            </label>

                            <select className="border border-gray-300 w-60 px-5 py-2 rounded-lg text-gray-400">
                                <option>7 Days</option>
                                <option>14 Days</option>
                                <option>30 Days</option>
                                <option>60 Days</option>
                                <option>90 Days</option>
                            </select>
                        </div>

                        {/* Auto Refill */}
                        <div className="flex items-center justify-between gap-5">
                            <label className="text-sm text-gray-600">
                                Auto-Refill Reminders
                            </label>

                            <ToggleSwitch checked={autoRefill} onChange={setAutoRefill}/>
                        </div>

                        {/* Default Refill Reminder Lead Time */}
                        <div className="flex items-center justify-between gap-5">
                            <label className="text-sm text-gray-600">
                                Default Refill Reminder Lead Time
                            </label>

                            <select className="border border-gray-300 w-60 px-5 py-2 rounded-lg text-gray-400">
                                <option>3 Days before expiry</option>
                                <option>5 Days before expiry</option>
                                <option>7 Days before expiry</option>
                            </select>
                        </div>

                        {/* Generic Substitution */}
                        <div className="flex items-center justify-between gap-5">
                            <label className="text-sm text-gray-600">
                                Allow Generic Substitution
                            </label>

                            <ToggleSwitch checked={genericSubstitution} onChange={setGenericSubstitution}/>
                        </div>

                        {/* Textarea part */}
                        <div className="flex flex-col gap-3 lg:col-span-2 lg:flex-row lg:items-start">
                            <label className="w-full text-sm text-gray-600 lg:w-1/2">
                                Default Pharmacy Notes
                            </label>

                            <textarea placeholder="Add default instructions shown on every prescription label" 
                                className="h-21 w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 rounded-md  outline placeholder:text-gray-400 focus:border-gray-600 lg:w-1/2"
                            />
                        </div>

                    </div>

                    {/* Cancel and save buttons */}
                    <div className="flex justify-end gap-2 border-t border-gray-300 py-4">
                        <button type="button" className="border border-gray-400 rounded-sm px-4 py-2 text-xs font-medium text-gray-600 hover:bg-red-600 hover:text-white ">
                            Cancel
                        </button>

                        <button type="button" className="rounded-md bg-green-600 px-4 py-2 text-xs font-medium text-white hover:bg-green-700">
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Prescription;
