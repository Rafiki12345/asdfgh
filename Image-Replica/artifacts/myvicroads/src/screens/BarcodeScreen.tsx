import barcodeImg from "@assets/IMG_5807_1782546132877.png";

interface Props { onClose: () => void; }

export default function BarcodeScreen({ onClose }: Props) {
  return (
    <div style={{ width: 390, height: 844, position: "relative", overflow: "hidden" }}>
      {/* Real barcode screenshot — contains the close button already */}
      <img src={barcodeImg} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />

      {/* Cover screenshot's status bar only */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 50, background: "white" }} />

      {/* Invisible tap area over the screenshot's built-in "Close" button */}
      <div onClick={onClose} style={{ position: "absolute", top: 50, right: 0, width: 100, height: 60, cursor: "pointer" }} />
    </div>
  );
}
