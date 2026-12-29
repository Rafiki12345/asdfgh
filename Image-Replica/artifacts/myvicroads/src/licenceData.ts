export interface LicenceData {
  name: string;
  licenceNumber: string;
  expiry: string;
  issueDate: string;
  conditions: string;
  dob: string;
  address: string;
  cardNumber: string;
  photoSrc: string | null;
  sigSrc: string | null;
}

export const DEFAULT_LICENCE: LicenceData = {
  name: "",
  licenceNumber: "",
  expiry: "",
  issueDate: "",
  conditions: "No conditions",
  dob: "",
  address: "",
  cardNumber: "",
  photoSrc: null,
  sigSrc: null,
};

const STORAGE_KEY = "myvr_licence";

export function loadLicenceData(): LicenceData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_LICENCE, ...JSON.parse(raw) };
  } catch {}
  return { ...DEFAULT_LICENCE };
}

export function saveLicenceData(data: LicenceData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("localStorage save failed", e);
  }
}

export async function compressImage(file: File, maxDim = 800): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.src = ev.target!.result as string;
    };
    reader.readAsDataURL(file);
  });
}
