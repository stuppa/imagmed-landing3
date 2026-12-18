CREATE TABLE "reels" (
	"lugar" text PRIMARY KEY NOT NULL,
	"titulo" text NOT NULL,
	"cita" text DEFAULT '' NOT NULL,
	"fuente" text DEFAULT '' NOT NULL,
	"video" jsonb,
	CONSTRAINT "reels_lugar_check" CHECK (lugar in ('servicio-1', 'servicio-2', 'testimonio', 'faq')),
	CONSTRAINT "reels_titulo_check" CHECK (titulo <> '')
);
--> statement-breakpoint
ALTER TABLE "reels" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE POLICY "lectura publica" ON "reels" AS PERMISSIVE FOR SELECT TO "anon", "authenticated" USING (true);--> statement-breakpoint
CREATE POLICY "admin" ON "reels" AS PERMISSIVE FOR ALL TO "authenticated" USING ((select privado.es_admin())) WITH CHECK ((select privado.es_admin()));--> statement-breakpoint

-- Permisos como en «extras»: primero se quita todo y luego se da solo lo necesario.
revoke all on public.reels from anon, authenticated;
--> statement-breakpoint
grant select on public.reels to anon;
--> statement-breakpoint
grant select, insert, update, delete on public.reels to authenticated, service_role;
--> statement-breakpoint

-- Videos de los reels: bucket público para leer; subir y borrar solo el admin. 50 MB es el máximo del plan gratis.
-- El navegador del admin sube directo con una URL firmada (Vercel no acepta más de 4.5 MB por petición).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('videos', 'videos', true, 52428800, array['video/mp4', 'image/webp', 'image/jpeg'])
on conflict (id) do nothing;
--> statement-breakpoint
create policy "admin sube videos" on storage.objects for insert to authenticated
  with check (bucket_id = 'videos' and (select privado.es_admin()));
--> statement-breakpoint
create policy "admin ve videos" on storage.objects for select to authenticated
  using (bucket_id = 'videos' and (select privado.es_admin()));
--> statement-breakpoint
create policy "admin borra videos" on storage.objects for delete to authenticated
  using (bucket_id = 'videos' and (select privado.es_admin()));
