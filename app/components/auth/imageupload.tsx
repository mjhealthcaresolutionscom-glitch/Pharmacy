"use client";

import React, { useRef } from "react";
import { MdOutlineDocumentScanner } from "react-icons/md";

interface DocumentUploadProps {
  selectedFile?: File | null;
  onFileChange: (file: File | null) => void;
  className?: string;
}

const DocumentUpload = ({
  selectedFile,
  onFileChange,
  className = "py-1",
}: DocumentUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;

    onFileChange(file);

    e.target.value = "";
  };

  return (
    <div className="flex justify-center">
      <div className="relative group w-full">
        <div className={`flex flex-col border-2 border-dashed w-full items-center justify-center bg-gray-50 ${className}`}>
          <p className="flex text-gray-700 font-medium mt-3 break-all text-center">
            <MdOutlineDocumentScanner className="text-green-600 text-xl relative bottom-" />
            {selectedFile?.name || "Upload image"}
          </p>

          <p className="text-sm text-gray-400 mt-1">
            {selectedFile ? "Document added successfully" : "Click here to select your document (only png, jpg, jpeg allowed)"}
          </p>
        </div>

        <div onClick={() => fileInputRef.current?.click()} className="absolute inset-0 cursor-pointer flex justify-center py-1" >
        </div>

        <input ref={fileInputRef} type="file" accept="image/*,.pdf" onChange={handleImageChange} className="hidden"/>
      </div>
    </div>
  );
};

export default DocumentUpload;
