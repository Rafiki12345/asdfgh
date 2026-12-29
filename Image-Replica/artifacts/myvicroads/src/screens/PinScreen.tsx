import { useState } from "react";
import pinImg from "@assets/IMG_5810_1782546132877.png";

interface Props {
  onUnlock: () => void;
}

const NUMBER_KEYS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export default function PinScreen({ onUnlock }: Props) {
  const [pin, setPin] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);

  const press = (d: number) => {
    if (pin.length >= 6 || loading) return;
    const next = [...pin, d];
    setPin(next);
    if (next.length === 6) {
      setLoading(true);
      setTimeout(onUnlock, 200);
    }
  };

  const del = () => {
    if (loading) return;
    setPin((p) => p.slice(0, -1));
  };

  return (
    <div style={{ width: 390, height: 844, position: "relative", overflow: "hidden", background: "white" }}>
      <img src={pinImg} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 56, background: "white" }} />
      <div style={{ position: "absolute", top: 376, left: 0, right: 0, height: 60, background: "white" }} />
      <div style={{
        position: "absolute",
        top: 387,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        gap: 26,
        pointerEvents: "none",
      }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} style={{
            width: 21,
            height: 21,
            borderRadius: "50%",
            border: "1.5px solid #1A1A2E",
            background: i < pin.length ? "#1A1A2E" : "white",
            transition: "background 0.15s",
          }} />
        ))}
      </div>
      <div
        aria-label="PIN keypad"
        style={{
          position: "absolute",
          top: 503,
          left: 17,
          display: "grid",
          gridTemplateColumns: "repeat(3, 100px)",
          gridAutoRows: "70px",
          columnGap: 28,
          rowGap: 2,
        }}
      >
        {NUMBER_KEYS.map((num) => (
          <button
            key={num}
            type="button"
            aria-label={`Enter ${num}`}
            onClick={() => press(num)}
            style={{
              width: 100,
              height: 70,
              padding: 0,
              border: 0,
              background: "transparent",
              cursor: loading ? "default" : "pointer",
            }}
          />
        ))}
        <button
          type="button"
          aria-label="Enter 0"
          onClick={() => press(0)}
          style={{
            gridColumn: 2,
            width: 100,
            height: 70,
            padding: 0,
            border: 0,
            background: "transparent",
            cursor: loading ? "default" : "pointer",
          }}
        />
        <button
          type="button"
          aria-label="Delete last digit"
          onClick={del}
          style={{
            gridColumn: 3,
            width: 100,
            height: 70,
            padding: 0,
            border: 0,
            background: "transparent",
            cursor: loading ? "default" : "pointer",
          }}
        />
      </div>
    </div>
  );
}
