// auth.js (مثال تبسيطي)
const jwt = require('jsonwebtoken');
const { saveRefreshTokenToDB, findRefreshToken, deleteRefreshToken } = require('./db');

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET;
const ACCESS_TOKEN_EXP = process.env.ACCESS_TOKEN_EXP || '15m';
const REFRESH_TOKEN_EXP = process.env.REFRESH_TOKEN_EXP || '7d';
const JWT_ISSUER = process.env.JWT_ISSUER;
const JWT_AUDIENCE = process.env.JWT_AUDIENCE;

function generateAccessToken(user) {
  return jwt.sign({ sub: user.id }, ACCESS_TOKEN_SECRET, {
    expiresIn: ACCESS_TOKEN_EXP,
    issuer: JWT_ISSUER,
    audience: JWT_AUDIENCE,
  });
}
