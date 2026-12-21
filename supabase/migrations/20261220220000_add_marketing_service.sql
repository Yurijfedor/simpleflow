ALTER TABLE public.leads
DROP CONSTRAINT leads_service_valid;

ALTER TABLE public.leads
ADD CONSTRAINT leads_service_valid
CHECK (
  service IN (
    'website',
    'simpleflow-start',
    'marketing',
    'automation',
    'ai',
    'booking',
    'other'
  )
);