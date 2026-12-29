import { Tab } from "@/App";
import { LicenceData } from "@/licenceData";
import homeImg from "@assets/IMG_5801_1782546132877.png";

interface Props {
  activeTab: Tab;
  goToTab: (tab: Tab) => void;
  licence: LicenceData;
  onViewLicence: () => void;
}

const tabs: Tab[] = ["home", "vehicles", "licence", "payments", "profile"];

export default function HomeScreen({ activeTab, goToTab, licence, onViewLicence }: Props) {
  const firstName = licence.name.trim().split(/\s+/)[0] || "User";
  const hasDefaultGreeting = firstName.toLowerCase() === "rafael";

  return (
    <div style={{ width: 390, height: 844, position: "relative", overflow: "hidden" }}>
      <img src={homeImg} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />

      {/* Cover screenshot's status bar with matching background */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 58,
        background: "#EEF2F3", zIndex: 2,
      }} />

      {!hasDefaultGreeting && (
        <>
          <div style={{
            position: "absolute", top: 52, left: 18, right: 18, height: 55,
            background: "#EEF2F3", zIndex: 2,
          }} />
          <div style={{
            position: "absolute", top: 61, left: 24,
            color: "#233448", fontSize: 36, lineHeight: 1.1,
            fontWeight: 700, letterSpacing: -0.8, zIndex: 3,
          }}>
            Hi {firstName}
          </div>
        </>
      )}

      {/* My licence card click area */}
      <div onClick={onViewLicence} style={{ position: "absolute", bottom: 83, left: 0, right: 0, height: 85, cursor: "pointer" }} />

      {/* Nav click areas */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 83, display: "flex" }}>
        {tabs.map(tab => (
          <div key={tab} onClick={() => goToTab(tab)} style={{ flex: 1, height: "100%", cursor: "pointer" }} />
        ))}
      </div>
    </div>
  );
}
