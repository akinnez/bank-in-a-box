import { useRef, useCallback, useState } from "react";
import { uploadTierImage } from "@/features/Settings/services/accountTier";
import { validateImage } from "@/lib/validateImage";

export const useUploadManager = (onSuccess?: (url: string) => void) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const REQUIRED_WIDTH = 800;
  const REQUIRED_HEIGHT = 400;

  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const [fileName, setFileName] = useState("");
  const [onDrag, setDrag] = useState(false);

  const handleUpload = async (file: File) => {
    // 1. Reset State
    setIsUploading(true);
    setIsError(false);
    setErrorMsg("");
    setProgress(0);
    setFileName(file.name);

    // 2. Validation Logic (Simplified for brevity, keep your dimension checks here)
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Invalid file type");
      setIsError(true);
      setIsUploading(false);
      return;
    }

    await validateImage(
      file,
      REQUIRED_WIDTH,
      REQUIRED_HEIGHT,
      setIsUploading,
      setIsError,
      setErrorMsg,
    );

    // 3. Process to Base64 & Upload
    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64 = (e.target?.result as string).split(",")[1];
      try {
        const { data } = await uploadTierImage({ mediaFile: base64 }, (p) =>
          setProgress(Math.floor((p.loaded * 100) / (p.total ?? 1))),
        );

        setIsUploading(false);
        setErrorMsg("Upload successful!");
        if (onSuccess) onSuccess(data.url); // Pass URL back to Parent (Form)
      } catch (err) {
        setIsError(true);
        setErrorMsg("Upload failed");
        setIsUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDrag(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDrag(false);
  }, []);

  return {
    state: { isUploading, progress, errorMsg, isError, fileName, onDrag },
    fileInputRef,
    onClick: () => fileInputRef.current?.click(),
    onFileSelected: (e: any) =>
      e.target.files?.[0] && handleUpload(e.target.files[0]),
    onDrop: (e: any) => {
      e.preventDefault();
      if (e.dataTransfer.files?.[0]) handleUpload(e.dataTransfer.files[0]);
    },
    onDragOver,
    onDragLeave,
  };
};
