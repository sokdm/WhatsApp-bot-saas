const crypto = require('crypto');

const generateId = () => crypto.randomUUID();
const generateCode = () => crypto.randomInt(100000, 999999).toString();
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const formatPhoneNumber = (number, countryCode) => {
  let cleaned = number.replace(/\D/g, '');
  if (!cleaned.startsWith(countryCode)) {
    cleaned = countryCode + cleaned;
  }
  return cleaned + '@s.whatsapp.net';
};

module.exports = {
  generateId,
  generateCode,
  delay,
  formatPhoneNumber
};
