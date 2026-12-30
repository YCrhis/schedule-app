export const GUEST_PASSWORD_ERROR =
  "Guest access passwords must be at least 8 characters and no more than 72 UTF-8 bytes.";

export function isValidGuestPassword(password: string) {
  return password.length >= 8 && new TextEncoder().encode(password).length <= 72;
}
