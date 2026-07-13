const crypto = require("crypto");

// Keep this in .env in production
const ENCRYPTION_KEY = crypto
  .createHash("sha256")
  .update("your-super-secret-key")
  .digest(); // 32 bytes

const ALGORITHM = "aes-256-cbc";
const IV_LENGTH = 16;

/**
 * Encrypt Text
 * @param {string} text
 * @returns {string}
 */
const encryptPassword = (text) => {
  if (!text) return "";

  const iv = crypto.randomBytes(IV_LENGTH);

  const cipher = crypto.createCipheriv(
    ALGORITHM,
    ENCRYPTION_KEY,
    iv
  );

  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");

  // Store IV with encrypted text
  return `${iv.toString("hex")}:${encrypted}`;
};

/**
 * Decrypt Text
 * @param {string} encryptedText
 * @returns {string}
 */
const decryptPassword = (encryptedText) => {
  if (!encryptedText) return "";

  const [ivHex, encrypted] = encryptedText.split(":");

  const iv = Buffer.from(ivHex, "hex");

  const decipher = crypto.createDecipheriv(
    ALGORITHM,
    ENCRYPTION_KEY,
    iv
  );

  let decrypted = decipher.update(encrypted, "hex", "utf8");
  decrypted += decipher.final("utf8");

  return decrypted;
};

module.exports = {
  encryptPassword,
  decryptPassword,
};