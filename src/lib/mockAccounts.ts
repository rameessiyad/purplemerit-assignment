// There is no backend yet. These emails stand in for "existing accounts" so both
// the login (3b) and sign-up (3c) flows can be reached. Any other email is treated as new.
const EXISTING_ACCOUNTS = ["aanya@example.com"];

export function isExistingAccount(email: string): boolean {
  return EXISTING_ACCOUNTS.includes(email.trim().toLowerCase());
}

// Mock credentials so the error states can be reached without a backend.
export const MOCK_PASSWORD = "Creators@123"; // correct password for any existing account
export const MOCK_OTP = "123456"; // correct verification code

const TAKEN_USERNAMES = ["aanya", "admin", "creators"];

export function isUsernameTaken(username: string): boolean {
  return TAKEN_USERNAMES.includes(username.trim().toLowerCase());
}

/** Suggestions derived from the user's name, skipping taken or current ones. */
export function suggestUsernames(first: string, last: string, current: string): string[] {
  const f = first.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  const l = last.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!f) return [];
  const candidates = [l && `${f}.${l}`, l && `${f}_${l[0]}`, `its${f}`].filter(Boolean) as string[];
  return candidates.filter((c) => c !== current.toLowerCase() && !isUsernameTaken(c));
}
