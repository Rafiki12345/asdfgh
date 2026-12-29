import { useEffect } from "react";
import splashImg from "@assets/IMG_5811_1782546132877.png";

interface Props { onDone: () => void; }

export default function SplashScreen({ onDone }: Props) {
  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div style={{ width: 390, height: 844, position: "relative", overflow: "hidden", background: "white" }}>
      {/* Real screenshot */}
      <img src={splashImg} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />

      {/* Cover screenshot's status bar (top 50px) */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 50, background: "white" }} />

      {/* White out everything below the logo to remove static spinner and any other image artifacts */}
      <div style={{ position: "absolute", top: 240, left: 0, right: 0, bottom: 0, background: "white" }} />

      {/* Real animated spinner centred in the white area */}
      <div style={{
        position: "absolute",
        top: 460,
        left: "50%",
        marginLeft: -17,
        width: 34,
        height: 34,
        border: "3px solid #E8F5E9",
        borderTopColor: "#2E7D32",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
      }} />

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
