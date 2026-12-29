export function checkSignup(name: unknown, email: unknown, password: unknown) {
  if (typeof name !== "string" || !name.trim()) return "Enter your name";
  if (name.length > 60) return "Name is too long";
  if (typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email.trim()))
    return "Enter a valid email";
  if (typeof password !== "string" || password.length < 8)
    return "Password needs at least 8 characters";
  // bcrypt ignores everything after 72 bytes
  if (new TextEncoder().encode(password).length > 72)
    return "Password is too long";
  return null;
}

export function checkLogin(email: unknown, password: unknown) {
  if (typeof email !== "string" || !email.trim()) return "Enter your email";
  if (typeof password !== "string" || !password) return "Enter your password";
  return null;
}
