import UploadComponent from "@/components/upload-zone";
import Button from "@/components/Button";
import { setTier2Upgrade } from "@/features/Settings/store/accountTier";
import { openModal } from "../state/setting.state";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useState } from "react";

const SelfieCapture = ({ selfie }: { selfie: any }) => {
  const [loading, setLoading] = useState(true);
  const { value, set } = useLocalStorage("tierImage", {
    isImageSet: false,
    imgUrl: "",
  });

  const handleImageUpload = (url: string) => {
    console.log("Submitting selfie URL:", url);
    if (!url) {
      return setLoading(true);
    }
    setTier2Upgrade({ selfieUrl: url });
    set({
      imgUrl: url,
      isImageSet: true,
    });
    setLoading(false);
  };
  const handleSubmit = () => {
    openModal("EMPLOYMENT");
  };
  return (
    <>
      <div>
        <UploadComponent
          flex_row
          className="min-h-2.5! py-2!"
          onToggleLoading={() => {}}
          onUploadSuccess={handleImageUpload}
        >
          <div className="flex gap-x-1">
            <h3 className="text-[#0361AE] text-xs font-bold text-center! w-full">
              Upload your photo
            </h3>
          </div>
          <span className="text-gray-400 text-[10px] text-center">
            PNG, JPG (max. {selfie.dimension}px)
          </span>
        </UploadComponent>
        <Button
          className="w-full rounded-full! my-5"
          onClick={handleSubmit}
          disabled={loading}
        >
          {selfie.ctaLabel}
        </Button>
      </div>
    </>
  );
};
export default SelfieCapture;
