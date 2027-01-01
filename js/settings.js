// js/settings.js
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import { db } from "./firebase-config.js";

const SETTINGS_DOC = doc(db, "cat_meta", "settings");

// Completely empty defaults — zero personal data or habits in public repo
export const DEFAULT_SETTINGS = {
  cats: [],
  defaultItem: "",
  items: {},
  updatedAt: null
};

export async function loadSettings() {
  const snap = await getDoc(SETTINGS_DOC);
  if (!snap.exists()) {
    return structuredClone(DEFAULT_SETTINGS);
  }
  const data = snap.data();
  return {
    cats: Array.isArray(data.cats) ? data.cats : [],
    defaultItem: typeof data.defaultItem === "string" ? data.defaultItem : "",
    items: data.items && typeof data.items === "object" ? data.items : {},
    updatedAt: data.updatedAt || null
  };
}

export async function saveSettings(settings) {
  const payload = {
    cats: Array.isArray(settings.cats) ? settings.cats : [],
    defaultItem: typeof settings.defaultItem === "string" ? settings.defaultItem : "",
    items: settings.items && typeof settings.items === "object" ? settings.items : {},
    updatedAt: new Date().toISOString()
  };
  await setDoc(SETTINGS_DOC, payload, { merge: true });
  return payload;
}

