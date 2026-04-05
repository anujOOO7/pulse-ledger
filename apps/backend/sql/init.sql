CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
  type VARCHAR(10) NOT NULL CHECK (type IN ('income', 'expense')),
  category VARCHAR(40) NOT NULL,
  date DATE NOT NULL,
  notes VARCHAR(160) DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
