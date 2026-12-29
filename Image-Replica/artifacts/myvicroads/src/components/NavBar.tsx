import { Tab } from "@/App";

interface NavBarProps {
  activeTab: Tab;
  goToTab: (tab: Tab) => void;
}

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M3 11L11 3L19 11" stroke={active ? "#1B5E20" : "#6B7280"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5 9V18C5 18.55 5.45 19 6 19H9V14H13V19H16C16.55 19 17 18.55 17 18V9" stroke={active ? "#1B5E20" : "#6B7280"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function VehiclesIcon({ active }: { active: boolean }) {
  const c = active ? "#1B5E20" : "#6B7280";
  return (
    <svg width="24" height="18" viewBox="0 0 24 18" fill="none">
      <rect x="2" y="5" width="20" height="10" rx="2" stroke={c} strokeWidth="1.8"/>
      <path d="M5 5L7 1H17L19 5" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="6.5" cy="15" r="2" stroke={c} strokeWidth="1.8"/>
      <circle cx="17.5" cy="15" r="2" stroke={c} strokeWidth="1.8"/>
    </svg>
  );
}

function LicenceIcon({ active }: { active: boolean }) {
  const c = active ? "#1B5E20" : "#6B7280";
  return (
    <svg width="24" height="18" viewBox="0 0 24 18" fill="none">
      <rect x="2" y="2" width="20" height="14" rx="3" stroke={c} strokeWidth="1.8"/>
      <rect x="5" y="6" width="6" height="6" rx="1" stroke={c} strokeWidth="1.5"/>
      <line x1="14" y1="7" x2="19" y2="7" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="14" y1="10" x2="17" y2="10" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

function PaymentsIcon({ active }: { active: boolean }) {
  const c = active ? "#1B5E20" : "#6B7280";
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="11" r="9" stroke={c} strokeWidth="1.8"/>
      <text x="11" y="15.5" textAnchor="middle" fontSize="11" fontWeight="600" fill={c}>$</text>
    </svg>
  );
}

function ProfileIcon({ active }: { active: boolean }) {
  const c = active ? "#1B5E20" : "#6B7280";
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="8" r="4" stroke={c} strokeWidth="1.8"/>
      <path d="M3 20C3 16.134 6.686 13 11 13C15.314 13 19 16.134 19 20" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

export default function NavBar({ activeTab, goToTab }: NavBarProps) {
  const tabs: { id: Tab; label: string; Icon: React.FC<{ active: boolean }> }[] = [
    { id: "home", label: "Home", Icon: HomeIcon },
    { id: "vehicles", label: "Vehicles", Icon: VehiclesIcon },
    { id: "licence", label: "Licence", Icon: LicenceIcon },
    { id: "payments", label: "Payments", Icon: PaymentsIcon },
    { id: "profile", label: "Profile", Icon: ProfileIcon },
  ];

  return (
    <div style={{ position: "sticky", bottom: 0, background: "white", borderTop: "1px solid #E5E7EB", zIndex: 100 }}>
      <div style={{ display: "flex" }}>
        {tabs.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <div
              key={id}
              onClick={() => goToTab(id)}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 3,
                paddingTop: 8,
                paddingBottom: 16,
                fontSize: 10,
                fontWeight: isActive ? 600 : 500,
                color: isActive ? "#1B5E20" : "#6B7280",
                cursor: "pointer",
              }}
            >
              <div style={{
                width: 46,
                height: 32,
                borderRadius: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: isActive ? "#E8F5E9" : "transparent",
              }}>
                <Icon active={isActive} />
              </div>
              <span>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
