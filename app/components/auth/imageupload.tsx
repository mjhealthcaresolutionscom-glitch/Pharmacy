"use client";

import React, { useRef } from "react";
import { MdOutlineDocumentScanner } from "react-icons/md";

interface DocumentUploadProps {
  selectedFile?: File | null;
  onFileChange: (file: File | null) => void;
}

const DocumentUpload = ({
  selectedFile,
  onFileChange,
}: DocumentUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;

    onFileChange(file);

    // Allow selecting the same file again
    e.target.value = "";
  };

  return (
    <div className="flex justify-center">
      <div className="relative group w-full">
        <div className="flex flex-col border-2 border-dashed w-full p-3 items-center justify-center bg-gray-50">
          <p className="text-gray-700 font-medium mt-3 break-all text-center">
            {selectedFile?.name || "Upload image"}
          </p>

          <p className="text-sm text-gray-400 mt-1">
            {selectedFile
              ? "Document added successfully"
              : "Click here to select your document"}
          </p>
        </div>

        <div
          onClick={() => fileInputRef.current?.click()}
          className="absolute inset-0 cursor-pointer flex justify-center py-4"
        >
          <MdOutlineDocumentScanner className="text-green-600 text-2xl relative bottom-3" />
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.pdf"
          onChange={handleImageChange}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default DocumentUpload;
