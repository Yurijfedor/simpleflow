BEGIN;

-- Allow exhausted state for notification events.
ALTER TABLE public.marketing_notification_events
  DROP CONSTRAINT marketing_notification_events_status_check;

ALTER TABLE public.marketing_notification_events
  ADD CONSTRAINT marketing_notification_events_status_check
  CHECK (
    status IN (
      'pending',
      'processing',
      'processed',
      'failed',
      'exhausted'
    )
  );

-- Allow exhausted state for individual recipient deliveries.
ALTER TABLE public.marketing_notification_deliveries
  DROP CONSTRAINT marketing_notification_deliveries_status_check;

ALTER TABLE public.marketing_notification_deliveries
  ADD CONSTRAINT marketing_notification_deliveries_status_check
  CHECK (
    status IN (
      'pending',
      'sending',
      'sent',
      'failed',
      'exhausted'
    )
  );

COMMIT;