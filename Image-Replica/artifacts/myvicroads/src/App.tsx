import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { loadLicenceData, saveLicenceData, LicenceData } from "@/licenceData";
import SplashScreen from "@/screens/SplashScreen";
import PinScreen from "@/screens/PinScreen";
import HomeScreen from "@/screens/HomeScreen";
import VehiclesScreen from "@/screens/VehiclesScreen";
import LicenceScreen from "@/screens/LicenceScreen";
import ViewDetailsScreen from "@/screens/ViewDetailsScreen";
import PaymentsScreen from "@/screens/PaymentsScreen";
import ProfileScreen from "@/screens/ProfileScreen";
import PersonalInformationScreen from "@/screens/PersonalInformationScreen";
import BarcodeScreen from "@/screens/BarcodeScreen";
import QRScreen from "@/screens/QRScreen";

export type Screen =
  | "splash"
  | "pin"
  | "home"
  | "vehicles"
  | "licence"
  | "view-details"
  | "payments"
  | "profile"
  | "personal-information"
  | "barcode"
  | "qr";

export type Tab = "home" | "vehicles" | "licence" | "payments" | "profile";

function App() {
  const [screen, setScreen] = useState<Screen>("splash");
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [licence, setLicence] = useState<LicenceData | null>(null);

  useEffect(() => {
    const root = document.getElementById("root");
    const greyTopScreens: Screen[] = ["home", "vehicles", "licence", "payments", "profile"];
    const tone = greyTopScreens.includes(screen) ? "grey" : "white";
    root?.setAttribute("data-top-tone", tone);
    document.documentElement.setAttribute("data-top-tone", tone);
  }, [screen]);

  const updateLicence = (patch: Partial<LicenceData>) => {
    setLicence((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...patch };
      saveLicenceData(next);
      return next;
    });
  };

  const navigate = (s: Screen) => setScreen(s);

  const goToTab = (tab: Tab) => {
    setActiveTab(tab);
    navigate(tab as Screen);
  };

  const handleUnlock = () => {
    setLicence(loadLicenceData());
    navigate("home");
  };

  if (screen === "splash") return (
    <>
      <SplashScreen onDone={() => navigate("pin")} />
      <Analytics />
    </>
  );
  if (screen === "pin") return (
    <>
      <PinScreen onUnlock={handleUnlock} />
      <Analytics />
    </>
  );
  if (screen === "barcode") return (
    <>
      <BarcodeScreen onClose={() => navigate("view-details")} />
      <Analytics />
    </>
  );
  if (screen === "qr") return (
    <>
      <QRScreen onClose={() => navigate("view-details")} />
      <Analytics />
    </>
  );

  if (!licence) return (
    <>
      <Analytics />
    </>
  );

  if (screen === "view-details")
    return (
      <>
        <ViewDetailsScreen
          licence={licence}
          onBack={() => navigate("licence")}
          onBarcode={() => navigate("barcode")}
          onQR={() => navigate("qr")}
        />
        <Analytics />
      </>
    );
  if (screen === "personal-information")
    return (
      <>
        <PersonalInformationScreen
          licence={licence}
          updateLicence={updateLicence}
          nameLocked={false}
          onBack={() => navigate("profile")}
          onSaveChanges={() => navigate("home")}
        />
        <Analytics />
      </>
    );

  const navProps = { activeTab, goToTab };

  if (screen === "home") return (
    <>
      <HomeScreen {...navProps} licence={licence} onViewLicence={() => navigate("view-details")} />
      <Analytics />
    </>
  );
  if (screen === "vehicles") return (
    <>
      <VehiclesScreen {...navProps} />
      <Analytics />
    </>
  );
  if (screen === "licence") return (
    <>
      <LicenceScreen {...navProps} onViewDetails={() => navigate("view-details")} />
      <Analytics />
    </>
  );
  if (screen === "payments") return (
    <>
      <PaymentsScreen {...navProps} />
      <Analytics />
    </>
  );
  if (screen === "profile")
    return (
      <>
        <ProfileScreen
          {...navProps}
          onPersonalInfo={() => navigate("personal-information")}
        />
        <Analytics />
      </>
    );

  return (
    <>
      <Analytics />
    </>
  );
}

export default App;
