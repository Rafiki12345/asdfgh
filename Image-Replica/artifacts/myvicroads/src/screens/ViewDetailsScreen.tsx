import { useState, useEffect, useRef } from "react";
import { LicenceData } from "@/licenceData";
import bannerImg from "@assets/IMG_5662_1782567515945.jpeg";
import cardBodyImg from "@assets/IMG_5825_1782567515945.jpeg";
import coatOfArmsImg from "@assets/coa_nobg_1782741535608.png";
import barcodeImg from "@assets/IMG_5828_1782567515945.jpeg";
import eyeOffImg from "@assets/image_1782568948574.png";

type Tab = "Licence" | "Identity" | "Age";

interface Props {
  licence: LicenceData;
  onBack: () => void;
  onBarcode: () => void;
  onQR: () => void;
}

function formatDateTime(d: Date) {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const h = d.getHours() % 12 || 12;
  const m = String(d.getMinutes()).padStart(2, "0");
  const ampm = d.getHours() >= 12 ? "pm" : "am";
  return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()} ${h}:${m}${ampm}`;
}

function RedPBadge() {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      background: "#C0392B", color: "white", fontWeight: 700, fontSize: 13,
      width: 22, height: 22, borderRadius: 4, lineHeight: 1, flexShrink: 0,
    }}>P</span>
  );
}

function GreenCheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0 }}>
      <circle cx="10" cy="10" r="10" fill="#2E7D32"/>
      <path d="M5.5 10L8.5 13L14.5 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div style={{
      background: "#F5F5F5", padding: "10px 16px",
      marginLeft: -16, marginRight: -16,
      fontSize: 14, fontWeight: 600, color: "#1A2B4A",
      borderBottom: "1px solid #EBEBEB",
    }}>{title}</div>
  );
}

function FieldPair({ left, right, sharedDivider = false }: { left: React.ReactNode; right: React.ReactNode; sharedDivider?: boolean }) {
  return (
    <div style={{ display: "flex", ...(sharedDivider ? { borderBottom: "1px solid #F0F0F0" } : {}) }}>
      <div style={{ flex: 1 }}>{left}</div>
      <div style={{ flex: 1 }}>{right}</div>
    </div>
  );
}

function Field({ label, value, showDivider = true }: { label: string; value: React.ReactNode; showDivider?: boolean }) {
  return (
    <div style={{ padding: "11px 0", ...(showDivider ? { borderBottom: "1px solid #F0F0F0" } : {}) }}>
      <div style={{ fontSize: 12, color: "#8B92A5", marginBottom: 3, fontWeight: 500 }}>{label}</div>
      <div style={{ fontSize: 15, color: "#1A2B4A", fontWeight: 800 }}>{value}</div>
    </div>
  );
}

export default function ViewDetailsScreen({ licence, onBack, onBarcode, onQR }: Props) {
  const [tab, setTab] = useState<Tab>("Licence");
  const [showCardNum, setShowCardNum] = useState(false);
  const [refreshed] = useState(new Date());
  const [coaOpacity, setCoaOpacity] = useState(0.05);
  const permissionAsked = useRef(false);

  const orientationHandler = useRef((e: DeviceOrientationEvent) => {
    const gamma = e.gamma ?? 0;
    const opacity = Math.max(0.05, Math.min(0.95, Math.abs(gamma) / 80));
    setCoaOpacity(opacity);
  });

  const setupListener = () => {
    window.addEventListener("deviceorientation", orientationHandler.current);
  };

  const requestPermission = () => {
    if (permissionAsked.current) return;
    permissionAsked.current = true;
    const DoE = DeviceOrientationEvent as any;
    if (typeof DoE.requestPermission === "function") {
      DoE.requestPermission()
        .then((res: string) => { if (res === "granted") setupListener(); })
        .catch(() => {});
    }
  };

  useEffect(() => {
    const DoE = DeviceOrientationEvent as any;
    if (typeof DoE.requestPermission !== "function") {
      setupListener();
    }
    return () => window.removeEventListener("deviceorientation", orientationHandler.current);
  }, []);

  return (
    <div
      className="details-screen"
      onClick={requestPermission}
      style={{ width: 390, background: "white", display: "flex", flexDirection: "column", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
    >
      {/* ── Header ── */}
      <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px 16px 10px" }}>
        <div onClick={onBack} style={{ position: "absolute", left: 16, cursor: "pointer", padding: "4px 8px 4px 0", display: "flex", alignItems: "center" }}>
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
            <path d="M9 1L1 8.5L9 16" stroke="#1A2B4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span style={{ fontSize: 20, fontWeight: 700, color: "#1A2B4A" }}>View details</span>
      </div>

      {/* ── Scrollable body ── */}
        <div className="screen-scroll" style={{ flex: 1, overflowY: "auto", WebkitOverflowScrolling: "touch" as any }}>

        {/* Last refreshed */}
        <div style={{ padding: "2px 16px 14px", fontSize: 14, color: "#3D3D3D", textAlign: "center" }}>
          <span style={{ fontWeight: 700 }}>Last refreshed:</span> {formatDateTime(refreshed)}
        </div>

        {/* ── Licence card ── */}
        <div style={{ width: "100%", overflow: "hidden" }}>
          <img src={bannerImg} alt="" style={{ width: "100%", display: "block", height: 66, objectFit: "cover", objectPosition: "left center" }} />

          <div style={{ position: "relative" }}>
            <img src={cardBodyImg} alt="Licence card" style={{ width: "100%", display: "block" }} />

            {/* Photo / cover */}
            <div style={{ position: "absolute", top: "7%", left: "5.25%", width: "42%", height: 222, overflow: "hidden", borderRadius: 8, pointerEvents: "none" }}>
              {licence.photoSrc ? (
                <img src={licence.photoSrc} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center", display: "block" }} />
              ) : (
                <div style={{ width: "100%", height: "100%", background: "#C8BFB4" }} />
              )}
              <img src={coatOfArmsImg} alt="" style={{ position: "absolute", top: "6.5%", left: -8, height: "36.75%", width: "auto", pointerEvents: "none", filter: "brightness(3)", opacity: coaOpacity, transition: "opacity 0.15s ease" }} />
              <img src={coatOfArmsImg} alt="" style={{ position: "absolute", bottom: "6.5%", left: -8, height: "36.75%", width: "auto", pointerEvents: "none", filter: "brightness(3)", opacity: coaOpacity, transition: "opacity 0.15s ease" }} />
              <img src={coatOfArmsImg} alt="" style={{ position: "absolute", top: "50%", right: -8, transform: "translateY(-50%)", height: "36.75%", width: "auto", pointerEvents: "none", filter: "brightness(3)", opacity: coaOpacity * 0.92, transition: "opacity 0.15s ease" }} />
            </div>

            {/* Tap right panel to reveal QR */}
            <div onClick={onQR} style={{ position: "absolute", bottom: "6%", right: "2%", width: "46%", height: "38%", cursor: "pointer" }} />
          </div>
        </div>

        {/* ── Segment control ── */}
        <div style={{ margin: "14px 16px 0" }}>
          <div style={{ display: "flex", alignItems: "center", background: "white", border: "1px solid #E2E2E7", borderRadius: 50, padding: "2px", height: 42 }}>
            {(["Licence", "Identity", "Age"] as Tab[]).map(t => (
              <div key={t} onClick={() => setTab(t)} style={{
                flex: 1, height: "100%", borderRadius: 50,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 15, fontWeight: tab === t ? 700 : 500,
                color: tab === t ? "white" : "#8B92A5", cursor: "pointer",
                background: tab === t ? "#1A2B4A" : "transparent",
                transition: "background 0.18s, color 0.18s", userSelect: "none",
              }}>{t}</div>
            ))}
          </div>
        </div>

        {/* ── Content ── */}
        <div style={{ padding: "4px 16px 32px" }}>

          {/* LICENCE TAB */}
          {tab === "Licence" && (
            <>
              <div style={{ paddingTop: 20, paddingBottom: 20, borderBottom: "1px solid #F0F0F0", display: "flex", alignItems: "center" }}>
                <div style={{ fontSize: 21, fontWeight: 700, color: "#1A2B4A" }}>{licence.name}</div>
              </div>

              <FieldPair
                left={<Field label="Licence number" value={licence.licenceNumber} />}
                right={<Field label="Expiry" value={licence.expiry} />}
              />

              <FieldPair sharedDivider
                left={
                  <div style={{ padding: "11px 0" }}>
                    <div style={{ fontSize: 12, color: "#8B92A5", marginBottom: 5, fontWeight: 500 }}>Licence type</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 15, color: "#1A2B4A", fontWeight: 800 }}>Car</span>
                      <RedPBadge />
                    </div>
                  </div>
                }
                right={<Field label="Date of birth" value={licence.dob} showDivider={false} />}
              />

              <div style={{ padding: "11px 0", borderBottom: "1px solid #F0F0F0" }}>
                <div style={{ fontSize: 12, color: "#8B92A5", marginBottom: 3, fontWeight: 500 }}>Address</div>
                <div style={{ fontSize: 15, color: "#1A2B4A", fontWeight: 800, whiteSpace: "pre-line" }}>{licence.address}</div>
              </div>

              <div style={{ padding: "11px 0", borderBottom: "1px solid #F0F0F0" }}>
                <div style={{ fontSize: 12, color: "#8B92A5", marginBottom: 8, fontWeight: 500 }}>Signature</div>
                <div style={{ minHeight: 50, display: "flex", alignItems: "center" }}>
                  {licence.sigSrc ? (
                    <img src={licence.sigSrc} style={{ maxHeight: 54, maxWidth: "100%", objectFit: "contain" }} />
                  ) : (
                    <svg viewBox="0 0 220 55" width="220" height="55" style={{ overflow: "visible" }}>
                      <path d="M10 38 C25 15, 40 42, 55 35 C65 30, 70 20, 85 28 C100 36, 108 18, 125 30 C138 40, 145 22, 160 32 C172 40, 180 25, 195 33 C205 38, 210 42, 215 40" fill="none" stroke="#1A2B4A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M30 44 C50 44, 80 46, 110 44" fill="none" stroke="#1A2B4A" strokeWidth="1.4" strokeLinecap="round" opacity="0.4"/>
                    </svg>
                  )}
                </div>
              </div>

              <SectionHeader title="Car probationary licence details" />

              <div style={{ padding: "11px 0", borderBottom: "1px solid #F0F0F0" }}>
                <div style={{ fontSize: 12, color: "#8B92A5", marginBottom: 5, fontWeight: 500 }}>Licence status</div>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <GreenCheckIcon />
                  <span style={{ fontSize: 15, color: "#1A2B4A", fontWeight: 800 }}>Current</span>
                </div>
              </div>

              <div style={{ padding: "11px 0", borderBottom: "1px solid #F0F0F0" }}>
                <div style={{ fontSize: 12, color: "#8B92A5", marginBottom: 5, fontWeight: 500 }}>Proficiency</div>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <RedPBadge />
                  <span style={{ fontSize: 15, color: "#1A2B4A", fontWeight: 800 }}>Red P</span>
                </div>
              </div>

              <Field label="Issue date" value={licence.issueDate} />
              <Field label="Expiry" value={licence.expiry} />

              <SectionHeader title="Other details" />

              <Field label="Conditions" value={licence.conditions} />

              <div style={{ padding: "11px 0", borderBottom: "1px solid #F0F0F0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 12, color: "#8B92A5", marginBottom: 3, fontWeight: 500 }}>Card number</div>
                  <div style={{ fontSize: 15, color: "#1A2B4A", fontWeight: 800, letterSpacing: showCardNum ? 0.5 : 2 }}>
                    {showCardNum ? licence.cardNumber : "*".repeat(licence.cardNumber.length)}
                  </div>
                </div>
                <div onClick={() => setShowCardNum(!showCardNum)} style={{ cursor: "pointer", padding: 6, opacity: showCardNum ? 0.4 : 1 }}>
                  <img src={eyeOffImg} alt="toggle" style={{ width: 28, height: 20, objectFit: "contain", display: "block" }} />
                </div>
              </div>

              <div style={{ padding: "14px 0 4px" }}>
                <div onClick={onBarcode} style={{ cursor: "pointer" }}>
                  <img src={barcodeImg} alt="Victoria Police barcode" style={{ width: "100%", display: "block" }} />
                </div>
              </div>
            </>
          )}

          {/* IDENTITY TAB */}
          {tab === "Identity" && (
            <div style={{ paddingTop: 4 }}>
              <div style={{ padding: "11px 0", borderBottom: "1px solid #F0F0F0" }}>
                <div style={{ fontSize: 12, color: "#8B92A5", marginBottom: 3, fontWeight: 500 }}>Full name</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#1A2B4A" }}>{licence.name}</div>
              </div>
              <Field label="Date of birth" value={licence.dob} />
              <div style={{ padding: "11px 0", borderBottom: "1px solid #F0F0F0" }}>
                <div style={{ fontSize: 12, color: "#8B92A5", marginBottom: 3, fontWeight: 500 }}>Address</div>
                <div style={{ fontSize: 15, color: "#1A2B4A", fontWeight: 800, whiteSpace: "pre-line" }}>{licence.address}</div>
              </div>
              <Field label="Licence number" value={licence.licenceNumber} />
              <Field label="Expiry" value={licence.expiry} />
            </div>
          )}

          {/* AGE TAB */}
          {tab === "Age" && (
            <div style={{ paddingTop: 20, paddingBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
              <GreenCheckIcon />
              <span style={{ fontSize: 15, color: "#1A2B4A", fontWeight: 800 }}>Over 18</span>
            </div>
          )}
        </div>
      </div>

      <div style={{ width: 134, height: 5, background: "#1A2B4A", borderRadius: 3, opacity: 0.15, margin: "8px auto 10px" }} />
    </div>
  );
}
