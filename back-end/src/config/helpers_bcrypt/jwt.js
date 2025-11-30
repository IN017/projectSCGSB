const jwt = require("jsonwebtoken");
require("dotenv").config();

const SECRET_KEY = process.env.JWT_SECRET;
const EXPIRES_IN = process.env.JWT_EXPIRES;

if (!SECRET_KEY) throw new Error("JWT_SECRET não definido no .env");
if (!EXPIRES_IN) throw new Error("JWT_EXPIRES não definido no .env");

/**
 * Gera um token JWT
 * @param {Object} payload - informações do usuário que vão no token
 * @returns {string} token
 */
function gerarToken(payload) {
  return jwt.sign(payload, SECRET_KEY, { expiresIn: EXPIRES_IN });
}

/**
 * Verifica se o token é válido
 * @param {string} token
 * @returns {Object} payload decodificado
 */
function verificarToken(token) {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (err) {
    throw new Error("Token inválido ou expirado");
  }
}

module.exports = {
  gerarToken,
  verificarToken
};