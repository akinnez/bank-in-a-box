export const validateImage = (file: File, width: number, height: number, setIsLoading:any, setIsError:any, setErrorMsg:any): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(img.src);
      if (img.naturalWidth === width && img.naturalHeight === height) {
        resolve();
      } else {
        setIsError(true)
        setErrorMsg(`Dimensions must be exactly ${width}x${height}px`)
        setIsLoading(false)
        reject();
      }
    };
    img.onerror = () => {
      setIsError(true)
      setErrorMsg("Could not load image.")
      setIsLoading(false)
      reject();}
  });
};