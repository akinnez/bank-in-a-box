import { useUploadManager } from "@/hooks/useUploadManager";
import "@/app/styles/upload-zone.css";
import React, { useEffect } from "react";
import { CloudUpload } from "lucide-react";

const UploadComponent = ({
  children,
  className,
  onUploadSuccess,
  onToggleLoading,
  flex_row = false,
}: {
  children: React.ReactNode;
  onUploadSuccess: (val: any) => void;
  onToggleLoading: (val: any) => void;
  className?: string;
  flex_row?: boolean;
}) => {
  const {
    fileInputRef,
    onDragOver,
    onDragLeave,
    onDrop,
    onClick,
    onFileSelected,
    state,
  } = useUploadManager((url) => {
    onUploadSuccess(url);
    onToggleLoading(false); // Signal parent that upload finished
  });

  useEffect(() => {
    onToggleLoading(state.isUploading);
  }, [state.isUploading]);

  return (
    <div className="tab-content">
      <div
        className={`border-2 border-dashed border-gray-300 rounded-2xl py-12 px-6 text-center cursor-pointer transition-all duration-300 ease-linear bg-primary min-h-70 flex flex-col justify-center items-center hover:bg-primary/45 hover:-translate-y-0.5  ${
          state.onDrag ? "drag-over" : ""
        } ${state.isUploading ? "uploading" : ""} ${className}`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={onClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="file-input hidden"
          onChange={onFileSelected}
        />

        {/* Conditional rendering based on state */}
        {!state.isUploading && (
          <div className={`upload-content ${flex_row ? "flex-row!" : ""}  `}>
            <div className="text-gray-600 h-14 w-14 rounded-full bg-gray-100 flex justify-center items-center">
              {/* SVG Icon */}
              <CloudUpload className="h-6.5 w-6.5" />
            </div>
            <div>{children}</div>
          </div>
        )}

        {state.isUploading && (
          <div className="upload-loading">
            {/* Simple CSS loading spinner placeholder */}
            <div className="loading-spinner"></div>
            <p>Uploading ** {state.fileName} **...</p>
            {state.progress >= 0 && !state.isError && state.progress + "%"}
          </div>
        )}

        {state.errorMsg && (
          <p
            className={
              "mt-2 text-sm " + (state.isError ? "text-error" : "text-success")
            }
          >
            {state.errorMsg}
          </p>
        )}
      </div>
    </div>
  );
};

export default UploadComponent;
