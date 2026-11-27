DROP POLICY IF EXISTS "Media metadata is public" ON public.cms_media;
CREATE POLICY "Admins read media metadata" ON public.cms_media FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
REVOKE SELECT ON public.cms_media FROM anon;