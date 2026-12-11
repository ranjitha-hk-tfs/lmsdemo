-- Accounts are separate from course-interest registrations. Role names here
-- describe the sign-in choices; their mapping to project roles is not decided.
CREATE TABLE IF NOT EXISTS lms_account (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email VARCHAR(255) NOT NULL CHECK (length(trim(email)) > 0),
  password_hash TEXT NOT NULL CHECK (length(password_hash) > 0),
  user_type VARCHAR(16) NOT NULL CHECK (user_type IN ('Student', 'Faculty', 'Admin')),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX IF NOT EXISTS lms_account_email_unique ON lms_account (lower(trim(email)));

-- Store only a digest of a randomly generated session token, never the token.
-- The application must set an expiry after the session policy is agreed.
CREATE TABLE IF NOT EXISTS lms_session (
  token_digest BYTEA PRIMARY KEY,
  account_id BIGINT NOT NULL REFERENCES lms_account(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS lms_session_account_idx ON lms_session (account_id);
CREATE INDEX IF NOT EXISTS lms_session_expiry_idx ON lms_session (expires_at);
