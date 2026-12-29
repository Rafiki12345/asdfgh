import { useState, useRef } from "react";
import { LicenceData, compressImage, DEFAULT_LICENCE } from "@/licenceData";

interface Props {
  licence: LicenceData;
  updateLicence: (patch: Partial<LicenceData>) => void;
  nameLocked: boolean;
  onBack: () => void;
  onSaveChanges: () => void;
}

const INPUT_STYLE: React.CSSProperties = {
  width: "100%",
  fontSize: 15,
  color: "#1A2B4A",
  fontWeight: 600,
  fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  background: "#F7F8FA",
  border: "1px solid #E8E8EC",
  borderRadius: 10,
  padding: "10px 12px",
  outline: "none",
  boxSizing: "border-box",
};

const LABEL_STYLE: React.CSSProperties = {
  fontSize: 12,
  color: "#8B92A5",
  fontWeight: 500,
  marginBottom: 5,
  fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
};

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={LABEL_STYLE}>{label}</div>
      {children}
    </div>
  );
}

export default function PersonalInformationScreen({ licence, updateLicence, nameLocked, onBack, onSaveChanges }: Props) {
  const [form, setForm] = useState({
    name: licence.name,
    dob: licence.dob,
    expiry: licence.expiry,
    issueDate: licence.issueDate,
    licenceNumber: licence.licenceNumber,
    cardNumber: licence.cardNumber,
    address: licence.address,
    conditions: licence.conditions,
  });
  const [saved, setSaved] = useState(true);
  const photoRef = useRef<HTMLInputElement>(null);
  const sigRef = useRef<HTMLInputElement>(null);

  const change = (k: keyof typeof form, v: string) => {
    setForm(f => ({ ...f, [k]: v }));
    setSaved(false);
  };

  const resetToDefaults = () => {
    const d = DEFAULT_LICENCE;
    updateLicence(d);
    setForm({
      name: d.name,
      dob: d.dob,
      expiry: d.expiry,
      issueDate: d.issueDate,
      licenceNumber: d.licenceNumber,
      cardNumber: d.cardNumber,
      address: d.address,
      conditions: d.conditions,
    });
    setSaved(true);
  };

  const save = () => {
    updateLicence(form);
    setSaved(true);
  };

  const saveChanges = () => {
    updateLicence(form);
    setSaved(true);
    onSaveChanges();
  };

  const handlePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImage(file, 800);
    updateLicence({ photoSrc: compressed });
  };

  const handleSig = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImage(file, 600);
    updateLicence({ sigSrc: compressed });
  };

  return (
    <div style={{
      width: 390,
      height: 844,
      background: "white",
      display: "flex",
      flexDirection: "column",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      overflow: "hidden",
    }}>
      {/* Header */}
      <div style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px 16px 12px",
        borderBottom: "1px solid #F0F0F0",
        flexShrink: 0,
      }}>
        <div onClick={onBack} style={{
          position: "absolute", left: 16,
          cursor: "pointer", padding: "4px 8px 4px 0",
          display: "flex", alignItems: "center",
        }}>
          <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
            <path d="M9 1L1 8.5L9 16" stroke="#1A2B4A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span style={{ fontSize: 18, fontWeight: 700, color: "#1A2B4A" }}>Personal Information</span>
        <button
          onClick={save}
          style={{
            position: "absolute", right: 16,
            background: "none", border: "none",
            fontSize: 16, fontWeight: 700,
            color: saved ? "#8B92A5" : "#2E7D32",
            cursor: saved ? "default" : "pointer",
            fontFamily: "inherit",
            padding: 0,
          }}
        >
          {saved ? "Saved" : "Save"}
        </button>
      </div>

      {/* Scrollable form */}
      <div className="screen-scroll" style={{ flex: 1, overflowY: "auto", WebkitOverflowScrolling: "touch" as any, padding: "20px 20px 32px" }}>

        <FormField label="Full name">
          <input
            style={{ ...INPUT_STYLE, ...(nameLocked ? { color: "#8B92A5", background: "#F0F0F4" } : {}) }}
            value={form.name}
            onChange={e => !nameLocked && change("name", e.target.value)}
            readOnly={nameLocked}
          />
        </FormField>

        <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
          <div style={{ flex: 1 }}>
            <div style={LABEL_STYLE}>Date of birth</div>
            <input style={INPUT_STYLE} value={form.dob} onChange={e => change("dob", e.target.value)} placeholder="01 Jan 2000" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={LABEL_STYLE}>Expiry date</div>
            <input style={INPUT_STYLE} value={form.expiry} onChange={e => change("expiry", e.target.value)} placeholder="16 Jun 2036" />
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
          <div style={{ flex: 1 }}>
            <div style={LABEL_STYLE}>Issue date</div>
            <input style={INPUT_STYLE} value={form.issueDate} onChange={e => change("issueDate", e.target.value)} placeholder="16 Jun 2026" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={LABEL_STYLE}>Licence number</div>
            <input style={INPUT_STYLE} value={form.licenceNumber} onChange={e => change("licenceNumber", e.target.value)} />
          </div>
        </div>

        <FormField label="Card number">
          <input style={INPUT_STYLE} value={form.cardNumber} onChange={e => change("cardNumber", e.target.value)} />
        </FormField>

        <FormField label="Address">
          <textarea
            style={{ ...INPUT_STYLE, resize: "none", lineHeight: 1.5 } as React.CSSProperties}
            rows={2}
            value={form.address}
            onChange={e => change("address", e.target.value)}
          />
        </FormField>

        <FormField label="Conditions">
          <input style={INPUT_STYLE} value={form.conditions} onChange={e => change("conditions", e.target.value)} />
        </FormField>

        {/* Photo */}
        <div style={{ marginBottom: 16 }}>
          <div style={LABEL_STYLE}>Licence photo</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              onClick={() => photoRef.current?.click()}
              style={{
                width: 72, height: 96, borderRadius: 6,
                background: "#F0F0F0", border: "1px dashed #C8C8CE",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", overflow: "hidden", flexShrink: 0,
              }}
            >
              {licence.photoSrc
                ? <img src={licence.photoSrc} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                : <span style={{ fontSize: 28, color: "#C8C8CE" }}>+</span>
              }
            </div>
            <div>
              <div style={{ fontSize: 13, color: "#1A2B4A", fontWeight: 600, marginBottom: 4 }}>
                {licence.photoSrc ? "Photo uploaded" : "No photo set"}
              </div>
              <div
                onClick={() => photoRef.current?.click()}
                style={{ fontSize: 13, color: "#2E7D32", fontWeight: 600, cursor: "pointer" }}
              >
                {licence.photoSrc ? "Change photo" : "Upload photo"}
              </div>
              {licence.photoSrc && (
                <div
                  onClick={() => updateLicence({ photoSrc: null })}
                  style={{ fontSize: 13, color: "#C0392B", fontWeight: 600, cursor: "pointer", marginTop: 2 }}
                >
                  Remove
                </div>
              )}
            </div>
            <input ref={photoRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhoto} />
          </div>
        </div>

        {/* Signature */}
        <div style={{ marginBottom: 16 }}>
          <div style={LABEL_STYLE}>Signature</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              onClick={() => sigRef.current?.click()}
              style={{
                width: 140, height: 56, borderRadius: 6,
                background: "#F0F0F0", border: "1px dashed #C8C8CE",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", overflow: "hidden", flexShrink: 0,
              }}
            >
              {licence.sigSrc
                ? <img src={licence.sigSrc} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                : <span style={{ fontSize: 24, color: "#C8C8CE" }}>✎</span>
              }
            </div>
            <div>
              <div
                onClick={() => sigRef.current?.click()}
                style={{ fontSize: 13, color: "#2E7D32", fontWeight: 600, cursor: "pointer" }}
              >
                {licence.sigSrc ? "Change signature" : "Upload signature"}
              </div>
              {licence.sigSrc && (
                <div
                  onClick={() => updateLicence({ sigSrc: null })}
                  style={{ fontSize: 13, color: "#C0392B", fontWeight: 600, cursor: "pointer", marginTop: 2 }}
                >
                  Remove
                </div>
              )}
            </div>
            <input ref={sigRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleSig} />
          </div>
        </div>

        {/* Reset button */}
        <div style={{ marginTop: 8, paddingTop: 20, borderTop: "1px solid #F0F0F0" }}>
          <button
            onClick={resetToDefaults}
            style={{
              width: "100%",
              padding: "13px 0",
              background: "none",
              border: "1.5px solid #E0E0E0",
              borderRadius: 12,
              fontSize: 15,
              fontWeight: 600,
              color: "#C0392B",
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Reset to defaults
          </button>
          <button
            onClick={saveChanges}
            style={{
              width: "100%",
              marginTop: 12,
              padding: "14px 0",
              background: "#1A2B4A",
              border: "none",
              borderRadius: 12,
              fontSize: 15,
              fontWeight: 700,
              color: "white",
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Save changes
          </button>
        </div>

      </div>

      {/* Home indicator */}
      <div style={{ width: 134, height: 5, background: "#1A2B4A", borderRadius: 3, opacity: 0.15, margin: "8px auto 10px", flexShrink: 0 }} />
    </div>
  );
}
