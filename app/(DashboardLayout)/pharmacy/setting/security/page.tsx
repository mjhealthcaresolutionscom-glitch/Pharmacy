
"use client";

import { SettingSidebar } from "../settingSidebar";
import ToggleSwitch from "../togglebutton";
import { useState } from "react";
import { LogOut, Pencil, LogOutIcon } from "lucide-react";

const Security = () => {
    const [pinLogin, setPinLogin] = useState(false);
    const [biometricLogin, setBiometricLogin] = useState(true);

    const sessions = [
        {
            device: "Chrome - Windows · This device",
            date: "07 Jul 2026, 09:20 AM",
        },
        {
            device: "Safari - iPhone 14",
            date: "05 Jul 2026, 06:45 PM",
        },
        {
            device: "Edge - Windows",
            date: "02 Jul 2026, 11:15 AM",
        },
    ];

    return (
        <>
            <h1 className="font-bold text-lg"> Settings </h1>

            <div className="my-3 w-full border-t border-gray-200" />

            <div className="my-5 flex min-h-118 w-full rounded-md border border-gray-200">

                {/* Left Sidebar */}
                <SettingSidebar />

                {/* Main Security Content */}
                <div className="min-w-0 flex-1 px-5 lg:px-8">

                    <div className="mt-5">
                        <h1 className="text-2xl font-bold text-gray-700">
                            Security
                        </h1>

                        <div className="mt-4 border-t border-gray-200" />
                    </div>

                    <div className="grid grid-cols-1 gap-6 py-6 xl:grid-cols-[1.5fr_1fr]">

                        {/* Security Options */}
                        <div className="min-w-0">

                            {/* Password */}
                            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                                <div>
                                    <h3 className="text-base font-semibold text-gray-700">
                                        Password
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Change your account password
                                    </p>
                                </div>

                                <button type="button" className="rounded-md border border-gray-200 p-2 text-gray-700 hover:bg-gray-100">
                                    <Pencil size={14} />
                                </button>
                            </div>

                            {/* PIN Login */}
                            <div className="flex items-center justify-between border-b border-gray-200 py-4">
                                <div>
                                    <h3 className="text-base font-semibold text-gray-700">
                                        PIN Login
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Use a 4-6 digit PIN for quick sign-in
                                    </p>
                                </div>

                                <ToggleSwitch checked={pinLogin} onChange={setPinLogin}/>
                            </div>

                            {/* Biometric Login */}
                            <div className="flex items-center justify-between py-4">
                                <div>
                                    <h3 className="text-base font-semibold text-gray-700">
                                        Biometric Login
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Use fingerprint or face recognition to sign in
                                    </p>
                                </div>

                                <ToggleSwitch checked={biometricLogin} onChange={setBiometricLogin}/>
                            </div>

                        </div>

                        {/* Login Sessions */}
                        <div className="rounded-md border border-gray-200 bg-gray-50 p-5">

                            <h3 className="text-sm font-semibold text-gray-700">
                                Login Sessions
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                The associated browsers & devices
                            </p>

                            <button type="button" className="mt-1 flex items-center gap-1 rounded-md bg-green-600 px-3 py-2 text-xs font-medium text-white hover:bg-green-700">
                                <LogOut size={13} />
                                Sign Out From All Devices
                            </button>

                            <div className="mt-3 px-2">
                                {sessions.map((session, index) => (
                                    <div key={index} className={`flex items-center justify-between gap-3 py-2 ${ index !== sessions.length - 1 ? "border-b border-gray-200": ""}`}>
                                        <div className="min-w-0">
                                            <h4 className="text-sm font-semibold text-gray-700">
                                                {session.device}
                                            </h4>

                                            <p className="mt-2 text-xs text-gray-500">
                                                {session.date}
                                            </p>
                                        </div>

                                        <button type="button" aria-label={`Sign out ${session.device}`} className="shrink-0 rounded-md border border-gray-200 bg-white p-1.5 text-gray-700 hover:bg-gray-100">
                                            <LogOutIcon size={14} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
};

export default Security;
