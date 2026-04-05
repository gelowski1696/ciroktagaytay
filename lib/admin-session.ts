const SESSION_DURATION_MS = 1000 * 60 * 60 * 12;

export const ADMIN_SESSION_COOKIE = "cirok-admin-session";

export interface AdminSession {
  email: string;
  expiresAt: number;
}

export function getAdminConfig() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? "";
  const password = process.env.ADMIN_PASSWORD ?? "";
  const secret = process.env.ADMIN_SESSION_SECRET ?? "";

  return {
    email,
    password,
    secret,
    isConfigured: Boolean(email && password && secret),
  };
}

function encodeEmail(email: string) {
  return encodeURIComponent(email);
}

function decodeEmail(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return "";
  }
}

async function createSignature(value: string, secret: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(value),
  );

  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function createAdminSessionToken(email: string) {
  const { secret } = getAdminConfig();

  if (!secret) {
    throw new Error("Admin session secret is not configured.");
  }

  const normalizedEmail = email.trim().toLowerCase();
  const expiresAt = Date.now() + SESSION_DURATION_MS;
  const payload = `${normalizedEmail}|${expiresAt}`;
  const signature = await createSignature(payload, secret);

  return {
    token: `${expiresAt}|${encodeEmail(normalizedEmail)}|${signature}`,
    expiresAt,
  };
}

export async function verifyAdminSessionToken(token: string | null | undefined) {
  const { secret, isConfigured } = getAdminConfig();

  if (!token || !isConfigured) {
    return null;
  }

  const [expiresAtRaw, encodedEmail, signature] = token.split("|");

  if (!expiresAtRaw || !encodedEmail || !signature) {
    return null;
  }

  const expiresAt = Number(expiresAtRaw);

  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
    return null;
  }

  const email = decodeEmail(encodedEmail).trim().toLowerCase();

  if (!email) {
    return null;
  }

  const payload = `${email}|${expiresAt}`;
  const expectedSignature = await createSignature(payload, secret);

  if (signature !== expectedSignature) {
    return null;
  }

  return {
    email,
    expiresAt,
  } satisfies AdminSession;
}

export function validateAdminCredentials(email: string, password: string) {
  const config = getAdminConfig();

  if (!config.isConfigured) {
    return {
      success: false,
      error:
        "Admin access is not configured yet. Add ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET to .env.local.",
    } as const;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const normalizedPassword = password.trim();

  if (
    normalizedEmail !== config.email ||
    normalizedPassword !== config.password
  ) {
    return {
      success: false,
      error: "The admin email or password is incorrect.",
    } as const;
  }

  return { success: true } as const;
}
