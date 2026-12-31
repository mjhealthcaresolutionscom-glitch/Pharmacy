"use client";

import { useState } from "react";
import { SettingSidebar } from "../settingSidebar";
import ToggleSwitch from "../togglebutton";

const PrinterSettings = () => {
    const [printPreview, setPrintPreview] = useState(true);

    return (
        <>
            <h1 className="text-lg font-bold"> Settings </h1>

            <div className="my-3 w-full border-t border-gray-300" />

            <div className="my-5 flex w-full border border-gray-100">

                <SettingSidebar />

                <div className="mx-5 w-full min-w-0">

                    <div className="mt-5 pt-5">
                        <h1 className="text-xl font-bold leading-tight text-gray-600">
                            Printer Settings
                        </h1>

                        <div className="mt-4 border-t border-gray-200" />
                    </div>

                    <div className="grid grid-cols-1 gap-x-6 gap-y-4 py-6 lg:grid-cols-2">

                        <div className="flex items-center justify-between gap-5">
                            <label className=" shrink-0 text-sm text-gray-500">
                                Prescription Printer
                            </label>

                            <select className="h-10 w-60 rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-500 outline-none focus:border-green-500">
                                <option value="">Select</option>
                                <option value="HPLaserPro">HP LaserJet Pro</option>
                                <option value="Epson">Epson L3150</option>
                                <option value="BrotherHL">Brother HL-L2350DW</option>
                            </select>
                        </div>

                        {/* Label Printer */}
                        <div className="flex items-center justify-between gap-5">
                            <label className="text-sm text-gray-500">
                                Label Printer
                            </label>

                            <select className="h-10 w-60 rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-500 outline-none focus:border-green-500">
                                <option value="">Select</option>
                                <option value="Zebra">Zebra ZD220</option>
                                <option value="DymoLabelWriter">Dymo LabelWriter 450</option>
                                <option value="BrotherQL">Brother QL-800</option>
                            </select>
                        </div>

                        <div className="flex items-center justify-between gap-5">
                            <label className="text-sm text-gray-500">
                                Default Paper Size
                            </label>

                            <select className="h-10 w-60 rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-500 outline-none focus:border-green-500">
                                <option value="A4">A4</option>
                                <option value="A5">A5</option>
                                <option value="Thermal">Thermal 4X6</option>
                            </select>
                        </div>

                        {/* Print Preview */}
                        <div className="flex items-center justify-between gap-5">
                            <label className="text-sm text-gray-500">
                                Print Preview
                            </label>

                            <div className="flex w-60 items-center">
                                <ToggleSwitch checked={printPreview} onChange={setPrintPreview}/>
                            </div>
                        </div>

                        <div className="flex items-center justify-between gap-5">
                            <label className="text-sm text-gray-500">
                                Test
                            </label>

                            <div className="w-60">
                                <button type="button" className="h-10 border border-gray-400 rounded-sm px-3 text-xs font-medium text- transition-colors hover:bg-green-600 hover:text-white">
                                    Test Print
                                </button>
                            </div>
                        </div>

                    </div>

                    <div className="flex justify-end gap-2 border-t border-gray-200 py-4">
                        <button type="button" className="border border-gray-500 w-20 rounded-md bg-gray-100 px-3 py-2 text-xs font-medium text-gray-600 hover:bg-red-600 hover:text-white">
                            Cancel
                        </button>

                        <button type="button" className="rounded-md bg-green-600 px-3 py-2 text-xs font-medium text-white hover:bg-green-700">
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PrinterSettings;
