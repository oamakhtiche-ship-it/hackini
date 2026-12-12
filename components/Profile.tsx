

export const CONFIG = {
  // Where your login/signup stores the connected user (JSON). First key found is used.
  userKeys: ['user', 'currentUser', 'fisherman', 'elBahriUser'],
  // Where your auth code stores the token (removed on logout).
  tokenKeys: ['token', 'authToken', 'accessToken', 'jwt'],
  loginUrl: '/login',
  // Optional backend: if set, Save also sends PUT {apiUrl} with the profile JSON.
  apiUrl: null as string | null, // e.g. '/api/fishermen/me'
  requireAuth: true,
  defaultCenter: [36.9, 5.5] as [number, number],
  defaultZoom: 5,
};

export type Vessel = {
  name: string;
  registrationNumber: string;
  type: string;
  length: string;
  photo: string;
  lat: number | null;
  lng: number | null;
};

export type Profile = {
  fullName: string;
  email: string;
  licenceNumber: string;
  phone: string;
  homePort: string;
  photo: string;
  vessel: Vessel;
};

export type Session = {
  raw: Record<string, any> | null;
  wrapper: Record<string, any> | null;
  store: Storage;
  key: string;
};

/* ---------------- Storage ---------------- */
function stores(): Storage[] {
  return [window.localStorage, window.sessionStorage];
}

export function findStored(keys: string[]) {
  for (const store of stores()) {
    for (const key of keys) {
      try {
        const val = store.getItem(key);
        if (val) return { store, key, val };
      } catch {
        /* storage blocked */
      }
    }
  }
  return null;
}

export function hasToken() {
  return !!findStored(CONFIG.tokenKeys);
}

export function loadSession(): Session {
  const hit = findStored(CONFIG.userKeys);
  if (!hit) return { raw: null, wrapper: null, store: window.localStorage, key: CONFIG.userKeys[0] };
  try {
    const parsed = JSON.parse(hit.val);
    const inner = parsed && typeof parsed.user === 'object' && parsed.user ? parsed.user : parsed;
    return { raw: inner, wrapper: inner === parsed ? null : parsed, store: hit.store, key: hit.key };
  } catch {
    return { raw: null, wrapper: null, store: hit.store, key: hit.key };
  }
}

export function clearSession() {
  for (const store of stores()) {
    try {
      [...CONFIG.tokenKeys, ...CONFIG.userKeys].forEach((k) => store.removeItem(k));
    } catch {
      /* ignore */
    }
  }
}

/* ---------------- Field names accepted from your backend ---------------- */
const ALIASES = {
  fullName: ['fullName', 'full_name', 'name', 'nom', 'username'],
  email: ['email', 'mail'],
  licenceNumber: [
  'licenceNumber',
  'licence_number',
  'licenseNumber',
  'license_number',
  'license',
  'fishingLicence',
  'fishing_licence',
  'licence',
],
  phone: ['phone', 'phoneNumber', 'phone_number', 'telephone', 'tel'],
  homePort: ['homePort', 'home_port', 'port'],
  photo: ['photo', 'avatar', 'picture', 'profilePhoto', 'profile_photo'],
};
const VESSEL_ALIASES = {
  name: ['name', 'vesselName', 'vessel_name', 'nom'],
  registrationNumber: ['registrationNumber', 'registration_number', 'registration', 'immatriculation'],
  type: ['type', 'vesselType', 'vessel_type'],
  length: ['length', 'vesselLength', 'vessel_length', 'longueur'],
  photo: ['photo', 'vesselPhoto', 'vessel_photo', 'image'],
};

const pick = (obj: any, names: string[]) => {
  if (!obj) return '';
  for (const n of names) if (obj[n] !== undefined && obj[n] !== null && obj[n] !== '') return obj[n];
  return '';
};
const setAlias = (obj: any, names: string[], value: any) => {
  const k = names.find((n) => n in obj) || names[0];
  obj[k] = value;
};
const numOrNull = (x: any) => {
  const n = parseFloat(x);
  return Number.isFinite(n) ? n : null;
};

export function emptyProfile(): Profile {
  return {
    fullName: '', email: '', licenceNumber: '', phone: '', homePort: '', photo: '',
    vessel: { name: '', registrationNumber: '', type: '', length: '', photo: '', lat: null, lng: null },
  };
}

export function normalize(raw: Record<string, any> | null): Profile {
  if (!raw) return emptyProfile();
  const v = raw.vessel || raw.boat || raw.bateau || {};
  const loc = v.location || {};
  const first = pick(raw, ['firstName', 'first_name', 'prenom']);
  const last = pick(raw, ['lastName', 'last_name']);
  return {
    fullName: pick(raw, ALIASES.fullName) || [first, last].filter(Boolean).join(' '),
    email: pick(raw, ALIASES.email),
    licenceNumber: String(pick(raw, ALIASES.licenceNumber)),
    phone: String(pick(raw, ALIASES.phone)),
    homePort: pick(raw, ALIASES.homePort),
    photo: pick(raw, ALIASES.photo),
    vessel: {
      name: pick(v, VESSEL_ALIASES.name),
      registrationNumber: String(pick(v, VESSEL_ALIASES.registrationNumber)),
      type: pick(v, VESSEL_ALIASES.type),
      length: String(pick(v, VESSEL_ALIASES.length)),
      photo: pick(v, VESSEL_ALIASES.photo),
      lat: numOrNull(v.lat ?? v.latitude ?? loc.lat ?? loc.latitude),
      lng: numOrNull(v.lng ?? v.lon ?? v.longitude ?? loc.lng ?? loc.lon ?? loc.longitude),
    },
  };
}

/* ---------------- Validation ---------------- */
export type FieldError = { field: string; msg: string };

export function validate(p: Profile): FieldError[] {
  const errors: FieldError[] = [];
  if (!p.fullName.trim()) errors.push({ field: 'fullName', msg: 'Full name is required.' });
  if (p.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p.email)) errors.push({ field: 'email', msg: 'Enter a valid email address.' });
  const phone = p.phone.replace(/\s+/g, '');
  if (phone && !/^(?:(?:\+|00)213|0)[1-9]\d{7,8}$/.test(phone)) {
    errors.push({ field: 'phone', msg: 'Enter a valid Algerian phone number (e.g. 0696442444).' });
  }
  const len = p.vessel.length.trim().replace(',', '.').replace(/\s*m$/i, '');
  if (len) {
    const n = parseFloat(len);
    if (!/^\d+(\.\d+)?$/.test(len) || n <= 0 || n > 150) {
      errors.push({ field: 'vesselLength', msg: 'Length must be a number in metres (e.g. 12.5).' });
    }
  }
  return errors;
}

export function cleanProfile(p: Profile): Profile {
  return {
    ...p,
    fullName: p.fullName.trim(),
    email: p.email.trim(),
    licenceNumber: p.licenceNumber.trim(),
    phone: p.phone.replace(/\s+/g, ''),
    homePort: p.homePort.trim(),
    vessel: {
      ...p.vessel,
      name: p.vessel.name.trim(),
      registrationNumber: p.vessel.registrationNumber.trim(),
      length: p.vessel.length.trim().replace(',', '.').replace(/\s*m$/i, ''),
    },
  };
}

/* ---------------- Save ---------------- */
export async function persist(session: Session, p: Profile) {
  const raw: Record<string, any> = session.raw ? JSON.parse(JSON.stringify(session.raw)) : {};
  setAlias(raw, ALIASES.fullName, p.fullName);
  setAlias(raw, ALIASES.email, p.email);
  setAlias(raw, ALIASES.licenceNumber, p.licenceNumber);
  setAlias(raw, ALIASES.phone, p.phone);
  setAlias(raw, ALIASES.homePort, p.homePort);
  if (p.photo) setAlias(raw, ALIASES.photo, p.photo);

  const vesselKey = ['vessel', 'boat', 'bateau'].find((k) => k in raw) || 'vessel';
  const v = raw[vesselKey] && typeof raw[vesselKey] === 'object' ? raw[vesselKey] : {};
  setAlias(v, VESSEL_ALIASES.name, p.vessel.name);
  setAlias(v, VESSEL_ALIASES.registrationNumber, p.vessel.registrationNumber);
  setAlias(v, VESSEL_ALIASES.type, p.vessel.type);
  setAlias(v, VESSEL_ALIASES.length, p.vessel.length);
  setAlias(v, VESSEL_ALIASES.photo, p.vessel.photo);
  v.lat = p.vessel.lat;
  v.lng = p.vessel.lng;
  raw[vesselKey] = v;

  if (CONFIG.apiUrl) {
    const tokenHit = findStored(CONFIG.tokenKeys);
    const res = await fetch(CONFIG.apiUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(tokenHit ? { Authorization: `Bearer ${tokenHit.val.replace(/^"|"$/g, '')}` } : {}),
      },
      body: JSON.stringify(raw),
    });
    if (!res.ok) throw new Error(`Server error (${res.status})`);
  }

  const toStore = session.wrapper ? { ...session.wrapper, user: raw } : raw;
  session.store.setItem(session.key, JSON.stringify(toStore));
  session.raw = raw;
}

/* ---------------- Image resize (vessel photo) ---------------- */
export function resizeImage(file: File, maxSide = 1000, quality = 0.8): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the image.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('This file is not a valid image.'));
      img.onload = () => {
        const ratio = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * ratio);
        canvas.height = Math.round(img.height * ratio);
        canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}