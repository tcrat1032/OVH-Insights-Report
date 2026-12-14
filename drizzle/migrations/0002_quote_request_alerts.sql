CREATE EXTENSION IF NOT EXISTS pg_net WITH SCHEMA extensions;
ALTER TABLE public.quote_requests ADD COLUMN IF NOT EXISTS notified_at timestamptz;
CREATE OR REPLACE FUNCTION public.notify_new_quote()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, extensions AS $$
BEGIN
  BEGIN
    PERFORM net.http_post(
      url := 'https://rrdkrfxspqhyjbfrsoff.supabase.co/functions/v1/notify-quote',
      body := jsonb_build_object('id', NEW.id),
      headers := '{"Content-Type":"application/json"}'::jsonb
    );
  EXCEPTION WHEN OTHERS THEN
    RAISE WARNING 'notify-quote call failed: %', SQLERRM;
  END;
  RETURN NEW;
END; $$;
REVOKE EXECUTE ON FUNCTION public.notify_new_quote() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS quote_requests_notify ON public.quote_requests;
CREATE TRIGGER quote_requests_notify AFTER INSERT ON public.quote_requests
FOR EACH ROW EXECUTE FUNCTION public.notify_new_quote();