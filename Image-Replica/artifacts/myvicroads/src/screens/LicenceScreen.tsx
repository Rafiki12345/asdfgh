import { Tab } from "@/App";
import img from "@assets/IMG_5803_1782546132877.png";

interface Props { activeTab: Tab; goToTab: (tab: Tab) => void; onViewDetails: () => void; }
const tabs: Tab[] = ["home", "vehicles", "licence", "payments", "profile"];

export default function LicenceScreen({ activeTab, goToTab, onViewDetails }: Props) {
  return (
    <div style={{ width: 390, height: 844, position: "relative", overflow: "hidden" }}>
      <img src={img} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 50, background: "#EEF2F3" }} />
      {/* My licence card overlay */}
      <div onClick={onViewDetails} style={{ position: "absolute", top: 132, left: 16, right: 16, height: 155, cursor: "pointer" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 83, display: "flex" }}>
        {tabs.map(tab => <div key={tab} onClick={() => goToTab(tab)} style={{ flex: 1, height: "100%", cursor: "pointer" }} />)}
      </div>
    </div>
  );
}
