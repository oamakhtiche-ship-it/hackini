
const ACCOUNTS_KEY = "elBahriAccounts";

export type LocalUser = {
  id: string;
  fullName: string;
  name: string;
  email: string;
  role: string;
  port: string;
  license: string;
};

type StoredAccount = {
  user: LocalUser;
  salt: string;
  passwordHash: string;
};

function toBase64(bytes: Uint8Array): string {
  return btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""));
}

function fromBase64(value: string): Uint8Array {
  return Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
}

function randomBytes(length: number): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(length));
}


async function hashPassword(
  password: string,
  salt: Uint8Array
): Promise<string> {
  const passwordBytes = new TextEncoder().encode(password);

  // Copy into a regular ArrayBuffer to satisfy Web Crypto TypeScript types.
  const passwordBuffer = new ArrayBuffer(passwordBytes.byteLength);
  new Uint8Array(passwordBuffer).set(passwordBytes);

  const saltBuffer = new ArrayBuffer(salt.byteLength);
  new Uint8Array(saltBuffer).set(salt);

  const key = await crypto.subtle.importKey(
    "raw",
    passwordBuffer,
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const hash = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: saltBuffer,
      iterations: 150000,
      hash: "SHA-256",
    },
    key,
    256
  );

  return toBase64(new Uint8Array(hash));
}


function getAccounts(): StoredAccount[] {
  const saved = localStorage.getItem(ACCOUNTS_KEY);

  if (!saved) return [];

  try {
    return JSON.parse(saved) as StoredAccount[];
  } catch {
    return [];
  }
}

export async function registerAccount(
  details: Omit<LocalUser, "id" | "name">
    & { fullName: string; password: string }
): Promise<LocalUser> {
  const email = details.email.trim().toLowerCase();
  const accounts = getAccounts();

  if (accounts.some((account) => account.user.email === email)) {
    throw new Error("An account with this email already exists.");
  }

  const user: LocalUser = {
    id: crypto.randomUUID(),
    fullName: details.fullName.trim(),
    name: details.fullName.trim(),
    email,
    role: details.role,
    port: details.port,
    license: details.license.trim(),
  };

  const salt = randomBytes(16);
  const passwordHash = await hashPassword(details.password, salt);

  accounts.push({
    user,
    salt: toBase64(salt),
    passwordHash,
  });

  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));

  return user;
}

export async function loginAccount(
  email: string,
  password: string
): Promise<LocalUser> {
  const normalizedEmail = email.trim().toLowerCase();
  const account = getAccounts().find(
    (item) => item.user.email === normalizedEmail
  );

  if (!account) {
    throw new Error("Incorrect email or password.");
  }

  const salt = fromBase64(account.salt);
  const passwordHash = await hashPassword(password, salt);

  if (passwordHash !== account.passwordHash) {
    throw new Error("Incorrect email or password.");
  }

  return account.user;
}

export function createSession(user: LocalUser): void {
  const token = Array.from(randomBytes(32))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

  // These keys are compatible with the existing Profile.tsx helpers.
  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("token", token);
}

export function logout(): void {
  localStorage.removeItem("user");
  localStorage.removeItem("token");
}
