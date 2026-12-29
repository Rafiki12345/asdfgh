import { Tab } from "@/App";
import img from "@assets/IMG_5805_1782546132877.png";

interface Props {
  activeTab: Tab;
  goToTab: (tab: Tab) => void;
  onPersonalInfo: () => void;
}

const tabs: Tab[] = ["home", "vehicles", "licence", "payments", "profile"];

export default function ProfileScreen({ activeTab, goToTab, onPersonalInfo }: Props) {
  return (
    <div style={{ width: 390, height: 844, position: "relative", overflow: "hidden" }}>
      <img src={img} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />

      {/* Cover status bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 50, background: "#EEF2F3" }} />

      {/* "Personal information" row click area */}
      <div
        onClick={onPersonalInfo}
        style={{ position: "absolute", top: 213, left: 0, right: 0, height: 58, cursor: "pointer" }}
      />

      {/* Nav */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 83, display: "flex" }}>
        {tabs.map(tab => (
          <div key={tab} onClick={() => goToTab(tab)} style={{ flex: 1, height: "100%", cursor: "pointer" }} />
        ))}
      </div>
    </div>
  );
}
