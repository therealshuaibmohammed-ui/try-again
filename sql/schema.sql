CREATE TABLE IF NOT EXISTS accounts (
  id text PRIMARY KEY,
  opening_balance integer NOT NULL,
  balance integer NOT NULL
);
CREATE TABLE IF NOT EXISTS usage_records (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  account_id text NOT NULL REFERENCES accounts(id),
  call_id text NOT NULL,
  cost integer NOT NULL CHECK(cost > 0),
  balance_after integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS usage_account_call ON usage_records(account_id,call_id);
