import apiStore from "@/apiClient/apiStore";
import { apiClient } from "@/lib/api-client";
import { signal, action, asReadonly } from "nabd";
import { user } from "./userAccount/userStore";

export type CaptureState = "IDLE" | "LOADING" | "STREAMING" | "CAPTURED" | "ERROR";

// Internal Signals
const _state = signal<CaptureState>("IDLE");
const _stream = signal<MediaStream | null>(null);
// New signals for upload state
const _uploadProgress = signal(0);
export const uploadProgress = asReadonly(_uploadProgress);

// Public State
export const captureState = asReadonly(_state);

export const startCamera = action(async () => {
  _state.set("LOADING");
  _stream.set(null)

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "user",
        width: { ideal: 215 },
        height: { ideal: 304 },
      },
    });
    _stream.set(stream);
    _state.set("STREAMING");
    return stream;
  } catch (err) {
    console.error("Camera Access Error:", err);
    _state.set("ERROR");
    _stream.set(null)
    return null;
  }
});

export const stopCamera = action(() => {
  const stream = _stream.get();
  stream?.getTracks().forEach((track) => track.stop());
  _stream.set(null);
  if (_state.get() !== "CAPTURED") {
    _state.set("IDLE");
  }
});

export const setCaptured = action(() => {
  _state.set("CAPTURED");
  stopCamera();
});

const uploadProcess = async (formData:any) => {
  _uploadProgress.set(0);

  try {
    const response = await apiClient.post("/auth/verify-identity", formData, {
      onUploadProgress: (event) => {
        const percent = Math.round((event.loaded * 100) / (event.total || 1));
        _uploadProgress.set(percent);
      },
    });
    return response.data;
  } catch (error) {
    _uploadProgress.set(0);
    throw error;
  }
}

export const updateImageStore = apiStore(
  {
    mutation: (image: { imageFile: string }) => uploadProcess(image),
    optimistic(data, current) {
      return { ...current, photo: data.imageFile };
    },
    onSuccess: (res: DataResponse<{ url: string }>, current) => {
      // invalidate("user");
      // return {...current, photo: res.data.url};
      return res;
    },
  },
  user,
);