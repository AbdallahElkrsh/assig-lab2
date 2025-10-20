CREATE TABLE IF NOT EXISTS refresh_tokens (
  jti TEXT PRIMARY KEY,
  user_id INTEGER,
  issued_at INTEGER,
  expires_at INTEGER
);
