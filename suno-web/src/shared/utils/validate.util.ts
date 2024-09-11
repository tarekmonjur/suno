/**
 * Validates the username based on the following rules:
 * - No spaces
 * - No hyphens
 * - Only alphanumeric characters and underscores
 *
 * @param username The username to validate
 * @returns boolean Whether the username is valid
 */
export function validateUsername(username: string): boolean {
  const usernameRegex = /^[a-zA-Z0-9_]+$/;
  return usernameRegex.test(username);
}
