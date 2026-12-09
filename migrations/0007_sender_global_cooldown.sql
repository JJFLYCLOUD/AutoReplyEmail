-- Global sender cooldown: look up the most recent reply per mailbox + sender,
-- regardless of which rule sent it.
CREATE INDEX IF NOT EXISTS idx_reply_ledger_mailbox_sender_time
  ON reply_ledger(mailbox_id, sender_key, replied_at);
