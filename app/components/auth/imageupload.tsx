"use client";
import React, { useEffect, useRef, useState } from "react";
import DescriptionIcon from "@mui/icons-material/Description";

const DocumentUpload = ({ setValue, register, imaged}:{setValue?:any, register?:any, imaged?:any}) => {
  const [image, setImage] = useState<string>();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e:any) => {
    const file = e.target.files?.[0];

    if (file) {
      setImage(file.name);
    }
  };

  useEffect(() => {
    if (imaged) {
      setImage(imaged);
    }
  }, [imaged]);

  return (
    <div className="flex justify-center">
      <div className="relative group w-full">

        <div className="flex flex-col border-2 border-dashed w-full p-3 items-center justify-center bg-gray-50">
          <p className="text-gray-700 font-medium mt-3 break-all text-center">
            {image || "Upload image"}
          </p>

          <p className="text-sm text-gray-400 mt-1">
            {image? "Document added successfully" : "Click here to select your document"}
          </p>
        </div>

        <div onClick={() => fileInputRef.current?.click()} className="absolute inset-0 cursor-pointer flex justify-center py-2">
          <DescriptionIcon className="text-green-600 text-2xl" />
        </div>

        <input {...register} type="file" accept="image/*, .pdf"
          ref={(fileInputRef)}
          onChange={handleImageChange}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default DocumentUpload;
