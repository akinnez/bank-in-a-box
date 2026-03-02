import { signal, action, asReadonly } from "nabd";
import { uploadTierImage } from "@/features/Settings/services/accountTier";
import { AxiosProgressEvent } from "axios";

// 1. Define the State
const _isDragOver = signal(false);
const _isUploading = signal(false);
const _isUploadingError = signal(false);
const _isUploadingMsg = signal("");
const _progressPercent = signal(0);
const _base64String = signal("");
const _fileContent = signal("");
const _fileName = signal<string | null>(null);
const REQUIRED_WIDTH = 800;
const REQUIRED_HEIGHT = 400;

// 2. Export Read-only versions for UI
export const isDragOver = asReadonly(_isDragOver);
export const isUploading = asReadonly(_isUploading);
export const uploadedFileName = asReadonly(_fileName);
export const progressPercent = asReadonly(_progressPercent);
export const fileContent = asReadonly(_fileContent);
export const isUploadingMsg = asReadonly(_isUploadingMsg);
export const isUploadingError = asReadonly(_isUploadingError);

// 3. Actions
export const setDrag = action((active: boolean) => {
  _isDragOver.set(active);
});

export const handleUpload = action(async (file: File) => {
  _isDragOver.set(false);
  _isUploading.set(true);
  _fileName.set(file.name);
  _isUploadingError.set(false);
  _isUploadingMsg.set("");
  _progressPercent.set(0);
  _fileContent.set("");

  if (file) {
    validityCheck(file);
   await validateImageDimensions(file);
    uploadFile(file);
    setTimeout(()=>  handleFinalUpload(),100)
    return;
  }
});

function validateImageDimensions(file: File):Promise<void> {
  // 1. Create an in-memory Image object
  return new Promise((resolve, reject) => {
  const img = new Image();
  img.src = URL.createObjectURL(file);
  // Set up onload handler to check dimensions once image data is loaded
  img.onload = () => {
    const { naturalWidth, naturalHeight } = img;

    // 3. Revoke the temporary URL to free memory immediately after dimensions are read
    URL.revokeObjectURL(img.src);
    try {
      if (
        naturalWidth === REQUIRED_WIDTH &&
        naturalHeight === REQUIRED_HEIGHT
      ) {
        _isUploadingError.set(false);
        return resolve()
      } else {
        _isUploadingError.set(true);
        _isUploadingMsg.set(`Dimensions must be max ${REQUIRED_WIDTH}x${REQUIRED_HEIGHT}`);
        _isUploading.set(false)
       return reject(`Dimensions must be max ${REQUIRED_WIDTH}x${REQUIRED_HEIGHT}`);
      }
    } catch (error) {
      _isUploadingError.set(true);
      _isUploadingMsg.set("An error occurred ... Please, try again");
       _isUploading.set(false)
    return  reject("An error occurred ... Please, try again")
    }
  };

  // Set up onerror handler for potential loading issues
  img.onerror = () => {
    URL.revokeObjectURL(img.src);
    _isUploadingError.set(true);
    _isUploadingMsg.set("Could not load image to check dimensions.");
     _fileContent.set('')
      _isUploading.set(false)
    return reject("Could not load image to check dimensions.");
  };

  });
}

const validityCheck = (file: File) => {
  const validTypes = ["image/png", "image/jpeg", "image/gif", "image/svg+xml"];

  if (!validTypes.includes(file.type)) {
    _isUploadingError.set(true);
    _isUploadingMsg.set("Only SVG, PNG, JPG, or GIF files are allowed.");
     _fileContent.set('')
      _isUploading.set(false)
    return;
  }
};

function uploadFile(file: File) {
  const reader = new FileReader();
  reader.onload = (event) => {
    const fileContent = event.target?.result as string;
    const base64String = fileContent.split(",")[1];
    _fileContent.set(fileContent);
    _base64String.set(base64String);
  };
  reader.readAsDataURL(file);
}

async function handleFinalUpload() {
  const mediaFile = {
    mediaFile: _base64String.get(),
  };
  try {
    const { data } = await uploadTierImage(mediaFile, handleProgess);
    _fileContent.set(data.url);
    _isUploadingError.set(false);
    _isUploadingMsg.set("Upload successful!...");
  _isUploading.set(false)
  } catch (error: any) {
     _fileContent.set('')
    _isUploadingMsg.set("Error uploading file");
    _isUploading.set(false)
    _isUploadingError.set(true);
  }
}

const handleProgess = (progressEvent: AxiosProgressEvent) => {
  const { loaded, total } = progressEvent;
  if (loaded === undefined || total === undefined) {
    return;
  }
  // Calculate the percentage of the upload progress
  const percent = Math.floor((loaded * 100) / total);
  // Update the progress state
  _progressPercent.set(percent);
};
