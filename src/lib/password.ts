/** 8+ characters including a letter, a number and a symbol. */
export function isStrongPassword(value: string): boolean {
  return (
    value.length >= 8 && /[A-Za-z]/.test(value) && /\d/.test(value) && /[^A-Za-z0-9]/.test(value)
  );
}
