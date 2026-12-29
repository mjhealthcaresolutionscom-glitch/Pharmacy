
"use client";

import { useState } from "react";
import { SettingSidebar } from "../settingSidebar";
import RequiredField from "../../../../components/requiredField";
import { FieldInputText } from "../fieldsInput";
import { Label } from "@/components/medinexus/label";
import { Eye, EyeClosed } from "lucide-react";

interface Varification {
  password: string;
  confirmPassword: string;
}

const Setting = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  return (
    <>
        <h1 className="text-lg font-bold">Settings</h1>
        <div className="my-3 w-full border border-gray-300"></div>

        <div className="my-5 flex border border-gray-100">
            <SettingSidebar />

            <div className="mx-5 flex w-full flex-col">

                    <div className="mt-5 grid grid-cols-2 gap-10 pt-5">

                        <div className=" gap-2">
                            <div className=" flex gap-2 text-sm font-semibold text-slate-700">
                                New Password <RequiredField />
                            </div>

                            <div className="relative w-full">
                                <FieldInputText id="password" type={passwordVisible ? "text" : "password"} placeholder="Enter your password" className="h-10 w-full rounded-sm border-slate-200 bg-slate-100/20 py-20 text-sm text-gray-900 shadow-sm"/>

                                <button type="button" onClick={() => setPasswordVisible(!passwordVisible)} aria-label={passwordVisible ? "Hide password" : "Show password"} className="relative left-80 bottom-5 z-10 flex -translate-y-1/2 items-center justify-center text-slate-500 hover:text-slate-800">
                                    {passwordVisible ? ( <EyeClosed size={20} />) : ( <Eye size={20} />)}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="flex flex-col gap-2">
                            <div className=" flex gap-2 text-sm font-semibold text-slate-700">
                                Confirm Password <RequiredField />
                            </div>

                            <div className="relative w-full">
                                <FieldInputText id="confirm_password" type={confirmPasswordVisible ? "text" : "password"} placeholder="Confirm your password" className="h-10 w-full px-5 rounded-sm border-slate-200 bg-slate-100/20 pr-12 text-sm text-gray-900 shadow-sm placeholder:text-gray-400"/>

                                <button type="button" onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)} aria-label={confirmPasswordVisible? "Hide confirm password" : "Show confirm password"} className=" relative right-8 top-3 -translate-y-1/2 rounded-sm text-slate-500 hover:text-slate-800">
                                    {confirmPasswordVisible ? ( <EyeClosed size={20} /> ) : ( <Eye size={20} />)}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Cancel and Save Buttons */}
                    <div className="mt-4 flex w-full justify-end gap-2 border-t border-gray-300 py-4">
                        <button type="button" className="rounded-sm border border-gray-300 bg-gray-100 px-4 py-2 text-xs font-medium text-gray-700 hover:bg-gray-200">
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

export default Setting;
