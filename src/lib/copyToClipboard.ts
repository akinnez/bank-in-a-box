import { showNotify } from "./notification";

export const _copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    showNotify.success("Copied to Clipboard");
  } catch (err) {
    showNotify.error("Something went wrong");
    console.error("Failed to copy text: ", err);
  }
};
