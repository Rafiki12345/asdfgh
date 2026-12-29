import { useState, useEffect } from "react";
import qrImg from "@assets/IMG_5808_1782546132877.png";

interface Props { onClose: () => void; }

export default function QRScreen({ onClose }: Props) {
  const [seconds, setSeconds] = useState(114);

  useEffect(() => {
    const t = setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const timeStr = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  return (
    <div style={{ width: 390, height: 844, position: "relative", overflow: "hidden" }}>
      {/* Real QR screenshot — contains the close button already */}
      <img src={qrImg} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />

      {/* Cover screenshot's status bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 50, background: "white" }} />

      {/* Cover "Verify Permit" header text from screenshot and replace */}
      <div style={{
        position: "absolute", top: 50, left: 0, right: 100, height: 60,
        background: "white",
        display: "flex", alignItems: "center", paddingLeft: 20,
      }}>
        <span style={{ fontSize: 18, fontWeight: 700, color: "#1A2B4A", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
          Verify Licence
        </span>
      </div>

      {/* Invisible tap area over the screenshot's built-in "Close" button */}
      <div onClick={onClose} style={{ position: "absolute", top: 50, right: 0, width: 100, height: 60, cursor: "pointer" }} />

      {/* White band covering the screenshot's static "QR expires" countdown text */}
      <div style={{
        position: "absolute",
        top: 438,
        left: 0,
        right: 0,
        height: 56,
        background: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        <span style={{ fontSize: 19, color: "#3D3D3D", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
          QR expires <strong style={{ fontWeight: 700, color: "#1A1A2E" }}>{timeStr}</strong>
        </span>
      </div>
    </div>
  );
}
