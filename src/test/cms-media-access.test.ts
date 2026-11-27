import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const migrationSql = readFileSync(
  resolve(process.cwd(), "drizzle/migrations/0001_restrict_cms_media_metadata_reads.sql"),
  "utf8",
);

describe("CMS media metadata access", () => {
  it("limits metadata reads to admins and removes anonymous read grants", () => {
    expect(migrationSql).toContain(
      "CREATE POLICY \"Admins read media metadata\" ON public.cms_media FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));",
    );
    expect(migrationSql).toContain("REVOKE SELECT ON public.cms_media FROM anon;");
  });
});