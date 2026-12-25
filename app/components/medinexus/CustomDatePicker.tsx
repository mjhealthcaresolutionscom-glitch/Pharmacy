import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import { cva } from "class-variance-authority";
import { cn } from "../../libs/utils";

const inputVariants = cva(
  "h-10 w-full pl-3 rounded-sm  bg-slate-50/70 text-sm text-gray-900 shadow-sm transition-all hover:border-slate-300 hover:bg-white ",
  {
    variants: {
      variant: {
        default:
          "border border-slate-200 focus:bg-white focus:border-green-500 focus-visible:ring-4 focus:ring-green-500/10",

        gray:
          "border-gray-300 bg-gray-50 text-gray-900 focus:bg-white focus:border-green-500 focus-visible:ring-4 focus:ring-green-500/10",

        info:
          "focus:bg-white focus:border-green-500 focus-visible:ring-4 focus:ring-green-500/10",

        failure:
          "focus:border-error focus:ring-error focus-visible:ring",

        warning:
          "focus:bg-white focus:border-green-500 focus-visible:ring-4 focus:ring-green-500/10",

        success:
          "focus:bg-white focus:border-green-500 focus-visible:ring-4 focus:ring-green-500/10",
      },
    },

    defaultVariants: {
      variant: "default",
    },
  }
);

function CustomDatePicker({
  value,
  onChange,
  placeholder = "Select date",
  dateFormat = "yyyy-MM-dd",
  error,
  variant = "default",
  className = ""
}:{value?:any,onChange?:any,placeholder?:any,dateFormat?:any,error?:any,variant?:any,className?:string}) {

  const [formatedDate, setFormatedDate] = useState();
  const handleChange = (date:any) => {
    console.log("date",date);
    onChange(date)
  };


  return (
    <div className="">
      <DatePicker
        selected={value}
        onChange={handleChange}
        placeholderText={placeholder}
        dateFormat={dateFormat}
        wrapperClassName="w-full"
        className={cn(
          inputVariants({
            variant: error ? "failure" : variant,
          }),
          className="relative z-10"
        )}
      />

      {error && (
        <p className="text-error text-sm mt-1">
          {error}
        </p>
      )}
    </div>
  );
}

export default CustomDatePicker;