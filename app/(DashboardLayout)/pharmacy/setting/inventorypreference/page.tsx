"use client";

import { useState } from "react";
import { SettingSidebar } from "../settingSidebar";
import ToggleSwitch from "../togglebutton";

const InventoryPreference = () => {

    const [lowStockAlerts, setLowStockAlerts] = useState(true);
    const [expiryAlerts, setExpiryAlerts] = useState(true);
    const [autoReorder, setAutoReorder] = useState(false);

    return (
        <>
            <h1 className="font-bold text-lg text-gray-600">
                Settings
            </h1>

            <div className="my-3 w-full border-t border-gray-300" />

            <div className="my-5 flex border border-gray-100">
                <SettingSidebar />

                <div className="mx-5 w-full min-w-0">

                    {/* Inventory Preferences Heading */}
                    <div className="pt-5 mt-5">
                        <h1 className="text-lg font-bold leading-tight text-gray-600">
                            Inventory Preferences
                        </h1>

                        <div className="mt-4 border-t border-gray-300" />
                    </div>

                    {/* Inventory Preferences Fields */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-5 py-6">

                        <div className="flex items-center justify-around gap-5">
                            <label className="text-sm text-gray-600">
                                Low Stock Threshold
                            </label>

                            <div className="w-full max-w-65">
                                <input type="number" defaultValue="20" className="h-10 w-full rounded-md border border-gray-400 bg-white px-3 text-sm text-gray-500 outline-none focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!"/>

                                <p className="mt-1 text-xs text-gray-600">
                                    Alert when stock falls below this quantity
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between gap-5">
                            <label className="text-sm text-gray-600">
                                Expiry Alert Lead Time
                            </label>

                            <select className="w-50 border border-gray-300 p-2 rounded-sm">
                                <option>7 Days before expiry</option>
                                <option>15 Days before expiry</option>
                                <option>30 Days before expiry</option>
                                <option>60 Days before expiry</option>
                            </select>
                        </div>

                        {/* Low Stock Alerts */}
                        <div className="flex items-center justify-between ml-12">
                            <label className="text-sm text-gray-500">
                                Low Stock Alerts
                            </label>

                            <ToggleSwitch checked={lowStockAlerts} onChange={setLowStockAlerts}/>
                        </div>

                        {/* Auto Reorder */}
                        <div className="flex items-center justify-between">
                            <label className="text-sm text-gray-500">
                                Auto-Reorder
                            </label>

                            <ToggleSwitch checked={autoReorder} onChange={setAutoReorder}/>
                        </div>

                        <div className="flex items-center justify-between ml-12">
                            <label className="text-sm text-gray-500">
                                Expiry Alerts
                            </label>

                            <ToggleSwitch checked={expiryAlerts} onChange={setExpiryAlerts}/>
                        </div>

                        {/* Default Supplier */}
                        <div className="flex items-center justify-between gap-5">
                            <label className="text-sm text-gray-500">
                                Default Supplier
                            </label>

                            <select className=" max-w-80 border border-gray-300 p-2 rounded-sm">
                                <option value="">Select</option>
                                <option>MedSupply Co.</option>
                                <option>Pharma Direct</option>
                                <option>Global Health Distributer</option>
                            </select>
                        </div>

                    </div>

                    {/* Cancel and Save Buttons */}
                    <div className="flex justify-end gap-2 border-t border-[#E3E5EB] py-4">
                        <button type="button" className="border border-gray-300 w-30 rounded-md  px-4 py-2 text-xs font-medium text-gray-600 hover:bg-red-600 hover:text-white">
                            Cancel
                        </button>

                        <button type="button" className="rounded-md bg-green-600 w-30 px-4 py-2 text-xs font-medium text-white hover:bg-green-700">
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default InventoryPreference;
