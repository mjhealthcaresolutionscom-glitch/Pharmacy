
"use client";

import { useState } from "react";
import { SettingSidebar } from "../settingSidebar";
import ToggleSwitch from "../togglebutton";
import { Pill, AlertTriangle, CalendarX, ShoppingCart, Truck, ShieldAlert, } from "lucide-react";

const Notification = () => {
    const [notificationsOptions, setNotificationsOptions] = useState({
        prescription: { email: true, sms: true, app: true },
        stock: { email: true, sms: true, app: true },
        expiry: { email: true, sms: true, app: true },
        purchase: { email: true, sms: true, app: true },
        supplier: { email: true, sms: true, app: true },
        system: { email: true, sms: true, app: true },
    });

    const notificationItems = [
        {
            id: "prescription",
            title: "New Prescription",
            description: "Alert when a new prescription is received",
            icon: Pill,
        },

        {
            id: "stock",
            title: "Low Stock Alert",
            description: "Alert when a medicine stock falls below reorder level",
            icon: AlertTriangle,
        },
        
        {
            id: "expiry",
            title: "Expiry Alert",
            description: "Notify when a medicine batch nears expiry",
            icon: CalendarX,
        },
        
        {
            id: "purchase",
            title: "Purchase Order Updates",
            description: "Notify on purchase order status changes",
            icon: ShoppingCart,
        },
        
        {
            id: "supplier",
            title: "Supplier Delivery Updates",
            description: "Notify when a supplier delivery is delayed or arrives",
            icon: Truck,
        },
        
        {
            id: "system",
            title: "System Alerts",
            description: "Login attempts, data changes, or system updates.",
            icon: ShieldAlert,
        },
    ] as const;

    const handleToggle = (id, type) => {
        setNotificationsOptions({
            ...notificationsOptions,
            [id]: {
                ...notificationsOptions[id],
                [type]: !notificationsOptions[id][type],
            },
        });
    };

    return (
        <>
            <h1 className="text-lg font-bold"> Settings </h1>

            <div className="my-3 w-full border-t border-gray-200" />

            <div className="my-5 flex min-h-170 w-full rounded-md border border-gray-200">

                {/* Sidebar */}
                <SettingSidebar />

                {/* Main Content */}
                <div className="mx-5 w-full min-w-0">

                    <div className="mt-5">
                        <h1 className="text-xl font-bold text-gray-700">
                        Notifications
                    </h1>

                    <div className="mt-4 border-t border-gray-200" />
                </div>

                {/* Notification List */}
                <div className="flex flex-col gap-4 py-6">

                    {notificationItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div key={item.id} className="flex min-h-20 w-full items-center justify-between gap-4 border border-gray-200 rounded-md px-4 py-3">

                                {/* Icon and Description */}
                                <div className="flex min-w-0 items-center gap-2">

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-gray-50">
                                        <Icon size={16} className="text-slate-500"/>
                                    </div>

                                    <div className="min-w-0">
                                        <h3 className="text-sm font-semibold text-gray-700">
                                            {item.title}
                                        </h3>

                                        <p className="mt-1 text-xs text-gray-500">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>

                                    {/* Toggle Buttons */}
                                <div className="flex items-center gap-5">

                                    <div className="flex flex-col items-center gap-1">
                                        <span className="text-sm text-gray-700">
                                            Email
                                        </span>

                                        <ToggleSwitch checked={notificationsOptions[item.id].email} onChange={() => handleToggle(item.id, "email")}/>
                                    </div>

                                    <div className="flex flex-col items-center gap-1">
                                        <span className="text-sm text-gray-700">
                                            SMS
                                        </span>

                                        <ToggleSwitch checked={notificationsOptions[item.id].sms} onChange={() =>handleToggle(item.id, "sms")}/>
                                    </div>

                                    <div className="flex flex-col items-center gap-1">
                                        <span className="text-sm text-gray-700">
                                            In App
                                        </span>

                                        <ToggleSwitch checked={notificationsOptions[item.id].app} onChange={() =>handleToggle(item.id, "app")}/>
                                    </div>

                                </div>

                            </div>
                        )})}
                    </div>

                </div>
            </div>
        </>
    );
};

export default Notification;
