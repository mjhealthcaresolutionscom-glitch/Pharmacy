"use client";
import { useState } from "react";

export const FieldInputText = (props) => {

    return (
        <input type="text" {...props} className={`w-90 h-10 border border-gray-400 text-gray-500 rounded px-3 text-[17px] focus:outline-none focus:border-2  placeholder:text-gray-400! transition-all hover:border-slate-300 hover:bg-white focus:bg-white focus:border-green-500! focus-visible:ring-4! focus:ring-green-500/10!`}/>
    );
};  