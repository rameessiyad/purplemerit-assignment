// There is no backend yet. These emails stand in for "existing accounts" so both
// the login (3b) and sign-up (3c) flows can be reached. Any other email is treated as new.
const EXISTING_ACCOUNTS = ["aanya@example.com"];

export function isExistingAccount(email: string): boolean {
  return EXISTING_ACCOUNTS.includes(email.trim().toLowerCase());
}
