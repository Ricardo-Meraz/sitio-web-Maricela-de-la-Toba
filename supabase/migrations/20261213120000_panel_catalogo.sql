-- Panel y catálogo de Maricela de la Toba
-- Cambia el valor vacío por el UID de tu cuenta de Supabase Auth para autorizarla en esta misma ejecución.

begin;

create table if not exists public.series (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  nombre text not null check (btrim(nombre) <> ''),
  descripcion text not null default '',
  orden integer not null default 0 check (orden >= 0),
  publicada boolean not null default false,
  revision integer not null default 0
);

create table if not exists public.obras (
  id uuid primary key default gen_random_uuid(),
  serie_id uuid references public.series(id) on delete restrict,
  slug text not null unique,
  titulo text not null check (btrim(titulo) <> ''),
  categoria text not null check (categoria in ('Figurativa', 'Abstracta')),
  pie text not null default '',
  imagen text not null check (btrim(imagen) <> ''),
  alt text not null default '',
  descripcion text not null default '',
  credito text not null default '',
  fuente text not null default '',
  datos jsonb not null default '[]'::jsonb check (jsonb_typeof(datos) = 'array'),
  titulo_descriptivo boolean not null default false,
  nota_imagen text,
  encuadre text,
  encuadre_portada text,
  ajuste_portada text check (ajuste_portada in ('cover', 'contain')),
  orden integer not null default 0 check (orden >= 0),
  orden_portada integer check (orden_portada > 0),
  publicada boolean not null default false,
  imagen_archivo text,
  revision integer not null default 0
);

alter table public.series add column if not exists revision integer not null default 0;
alter table public.obras add column if not exists revision integer not null default 0;
alter table public.obras add column if not exists imagen_archivo text;

create index if not exists obras_serie_orden_idx on public.obras (serie_id, orden);
create unique index if not exists obras_imagen_archivo_idx
  on public.obras (imagen_archivo) where imagen_archivo is not null;

create table if not exists public.administradores (
  usuario_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.series enable row level security;
alter table public.obras enable row level security;
alter table public.administradores enable row level security;

revoke all on table public.series, public.obras, public.administradores from public, anon, authenticated;
grant select on table public.series, public.obras to anon, authenticated;
grant insert, update on table public.series, public.obras to authenticated;
grant select on table public.administradores to authenticated;

drop policy if exists administradores_lectura_propia on public.administradores;
create policy administradores_lectura_propia on public.administradores
  for select to authenticated using (usuario_id = (select auth.uid()));

create or replace function public.es_administrador()
returns boolean language sql stable security invoker set search_path = ''
as $$
  select exists (
    select 1 from public.administradores
    where usuario_id = (select auth.uid())
  );
$$;
revoke all on function public.es_administrador() from public, anon, authenticated;
grant execute on function public.es_administrador() to authenticated;

drop policy if exists series_lectura_publica on public.series;
create policy series_lectura_publica on public.series
  for select to anon, authenticated using (publicada);
drop policy if exists obras_lectura_publica on public.obras;
create policy obras_lectura_publica on public.obras
  for select to anon, authenticated using (
    publicada and (
      serie_id is null or exists (
        select 1 from public.series s where s.id = obras.serie_id and s.publicada
      )
    )
  );

drop policy if exists series_admin on public.series;
create policy series_admin on public.series for all to authenticated
  using ((select public.es_administrador())) with check ((select public.es_administrador()));
drop policy if exists obras_admin on public.obras;
create policy obras_admin on public.obras for all to authenticated
  using ((select public.es_administrador())) with check ((select public.es_administrador()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('catalogo-maricela', 'catalogo-maricela', false, 4194304, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists maricela_imagenes_publicadas on storage.objects;
create policy maricela_imagenes_publicadas on storage.objects for select to anon, authenticated
  using (
    bucket_id = 'catalogo-maricela' and exists (
      select 1 from public.obras o
      where o.imagen_archivo = objects.name and o.publicada and (
        o.serie_id is null or exists (
          select 1 from public.series s where s.id = o.serie_id and s.publicada
        )
      )
    )
  );
drop policy if exists maricela_imagenes_admin on storage.objects;
create policy maricela_imagenes_admin on storage.objects for select to authenticated
  using (bucket_id = 'catalogo-maricela' and (select public.es_administrador()));
drop policy if exists maricela_subir_imagen on storage.objects;
create policy maricela_subir_imagen on storage.objects for insert to authenticated
  with check (bucket_id = 'catalogo-maricela' and (select public.es_administrador()));
drop policy if exists maricela_limpiar_imagen on storage.objects;
create policy maricela_limpiar_imagen on storage.objects for delete to authenticated
  using (
    bucket_id = 'catalogo-maricela' and (select public.es_administrador())
    and not exists (select 1 from public.obras o where o.imagen_archivo = objects.name)
  );

create or replace function public.guardar_carrusel(orden_nuevo uuid[], orden_anterior uuid[])
returns void language plpgsql security invoker set search_path = ''
as $$
declare
  orden_guardado uuid[];
begin
  if not public.es_administrador() then
    raise exception 'Acceso restringido' using errcode = '42501';
  end if;

  lock table public.series in share mode;
  lock table public.obras in share row exclusive mode;
  select coalesce(array_agg(o.id order by o.orden_portada, o.slug collate "C"), array[]::uuid[])
  into orden_guardado
  from public.obras o
  where o.orden_portada is not null and o.publicada and (
    o.serie_id is null or exists (
      select 1 from public.series s where s.id = o.serie_id and s.publicada
    )
  );

  if orden_guardado is distinct from orden_anterior then
    raise exception 'PORTADA_MODIFICADA';
  end if;

  if orden_nuevo is null or cardinality(orden_nuevo) <> (
    select count(*) from public.obras o
    where o.id = any(orden_nuevo) and o.publicada and (
      o.serie_id is null or exists (
        select 1 from public.series s where s.id = o.serie_id and s.publicada
      )
    )
  ) then
    raise exception 'PORTADA_OBRAS_INVALIDAS';
  end if;

  update public.obras
  set orden_portada = array_position(orden_nuevo, id), revision = revision + 1
  where orden_portada is distinct from array_position(orden_nuevo, id);
end;
$$;
revoke all on function public.guardar_carrusel(uuid[], uuid[]) from public, anon, authenticated;
grant execute on function public.guardar_carrusel(uuid[], uuid[]) to authenticated;

set local maricela.usuario_admin = '';

insert into public.administradores (usuario_id)
select nullif(current_setting('maricela.usuario_admin', true), '')::uuid
where nullif(current_setting('maricela.usuario_admin', true), '') is not null
on conflict (usuario_id) do nothing;

insert into public.series (slug, nombre, descripcion, orden, publicada)
values
  ('luna-sol-dualidad', 'Luna, Sol. Dualidad', 'Un encuentro entre el mar, los peces y la luz de la luna.', 1, true),
  ('otras-obras', 'Otras obras', 'Otros recorridos por la pintura figurativa y abstracta.', 2, true)
on conflict (slug) do nothing;

insert into public.obras (serie_id, slug, titulo, categoria, pie, imagen, alt, descripcion, credito, fuente, datos, titulo_descriptivo, nota_imagen, encuadre, encuadre_portada, ajuste_portada, orden, orden_portada, publicada)
values
  ((select id from public.series where slug = 'luna-sol-dualidad'), 'mi-geografia', 'Mi geografía', 'Figurativa', 'Técnica mixta · 2016', '/obras/mi-geografia.webp', 'Figura de perfil rodeada por peces y una luna en tonos dorados', 'Peces, mar y luna se encuentran en esta pieza de la serie Luna, Sol. Dualidad.', 'Colección Milenio Arte', 'https://www.coleccionmilenioarte.com/obras/mi-geografia', '[{"etiqueta":"Técnica","valor":"Óleo, acrílico y acuarela sobre tela"},{"etiqueta":"Medidas","valor":"134.5 × 134.5 × 7.5 cm"},{"etiqueta":"Año","valor":"2016"}]'::jsonb, false, null, null, 'center 35%', null, 1, 1, true),
  ((select id from public.series where slug = 'otras-obras'), 'figura-y-balanza', 'Figura y balanza', 'Figurativa', 'Pintura figurativa', '/obras/figura-y-balanza.webp', 'Figura de cabello dorado con una balanza y un ave', 'El cabello de la figura rodea una balanza y un ave en una composición de tonos ocres.', 'Pintura Artística y Decorativa', 'https://www.paisajesybodegones.com/2018/05/cuadros-figurativos-artisticas.html', '[{"etiqueta":"Género","valor":"Pintura figurativa"},{"etiqueta":"Formato","valor":"Horizontal"}]'::jsonb, true, null, null, 'center 40%', null, 2, 5, true),
  ((select id from public.series where slug = 'otras-obras'), 'diptico-geometrico', 'Díptico geométrico', 'Abstracta', 'Pintura abstracta', '/obras/diptico-geometrico.webp', 'Dos cuadros geométricos con líneas y bloques de tonos tierra', 'Dos paneles reúnen bloques de color y líneas finas sobre superficies en tonos tierra.', 'MutualArt', 'https://www.mutualart.com/Artwork/Maricela-de-la-Toba--Monterrey--S-XX/82AD2026CB431BA4C13EBC3C6FDE5A9F', '[{"etiqueta":"Técnica","valor":"Técnica mixta sobre tela"},{"etiqueta":"Formato","valor":"Díptico"}]'::jsonb, true, null, null, null, null, 3, null, true),
  ((select id from public.series where slug = 'otras-obras'), 'pavo-real', 'Pavo real', 'Figurativa', 'Título original no documentado', '/obras/pavo-real.webp', 'Cabeza de un pavo real azul y turquesa sobre planos geométricos dorados', 'Un pavo real de plumaje azul y turquesa ocupa el primer plano, frente a una composición geométrica de tonos dorados y oscuros.', 'Maricela de la Toba · Facebook oficial', 'https://www.facebook.com/photo/?fbid=907590471368650', '[{"etiqueta":"Autoría","valor":"Maricela de la Toba"},{"etiqueta":"Publicación","valor":"18 de enero de 2024"}]'::jsonb, true, null, 'center 38%', 'center 55%', null, 4, 2, true),
  ((select id from public.series where slug = 'otras-obras'), 'peces-koi', 'Peces koi', 'Figurativa', 'Título original no documentado', '/obras/peces-koi.webp', 'Peces blancos, azules y dorados de aletas largas sobre un fondo negro', 'Peces de aletas alargadas se cruzan sobre un fondo negro. El blanco, el azul y el dorado dibujan sus cuerpos y sus movimientos.', 'Maricela de la Toba · Facebook oficial', 'https://www.facebook.com/photo/?fbid=906883031439394', '[{"etiqueta":"Autoría","valor":"Maricela de la Toba"},{"etiqueta":"Publicación","valor":"17 de enero de 2024"}]'::jsonb, true, null, null, 'center 45%', null, 5, 4, true),
  ((select id from public.series where slug = 'otras-obras'), 'composicion-cuadrados-rojos', 'Abstract Composition in Red Squares', 'Abstracta', 'Óleo sobre tela · 2007', '/obras/composicion-cuadrados-rojos.webp', 'Cuadrados y rombos rojos y anaranjados dispuestos sobre una franja oscura horizontal', 'Una sucesión de cuadrados y rombos rojos y anaranjados recorre una composición horizontal. La ficha de subasta conserva el título en inglés.', 'Vogt Auction Galleries · registro en MutualArt', 'https://www.mutualart.com/Artwork/Abstract-Composition-in-Red-Squares/5E53C75D419EE9931A831330FF624DD1', '[{"etiqueta":"Técnica","valor":"Óleo sobre tela"},{"etiqueta":"Año","valor":"2007"},{"etiqueta":"Medidas publicadas","valor":"63 × 20 pulgadas"},{"etiqueta":"Registro de autoría","valor":"Maricela Delatoba (MutualArt)"}]'::jsonb, false, null, null, null, 'contain', 6, 3, true),
  ((select id from public.series where slug = 'otras-obras'), 'periodico-intervenido', 'Sin título (Periódico intervenido)', 'Figurativa', 'Intervención sobre papel · 2016', '/obras/periodico-intervenido.webp', 'Pez de tonos dorados pintado sobre una portada del periódico Milenio', 'Una figura de pez en tonos dorados se superpone a los titulares y las columnas de una portada de periódico.', 'Colección Milenio Arte', 'https://coleccionmilenioarte.blogspot.com/2016/10/maricela-de-la-toba.html', '[{"etiqueta":"Técnica","valor":"Lápiz de color, acrílico y plumón de oro falso sobre papel"},{"etiqueta":"Soporte","valor":"Papel de periódico"},{"etiqueta":"Medidas","valor":"41 × 28 cm"},{"etiqueta":"Año","valor":"2016"}]'::jsonb, false, null, null, null, null, 7, null, true),
  ((select id from public.series where slug = 'otras-obras'), 'oda-al-mar', 'Oda al Mar', 'Figurativa', 'Técnica mixta', '/obras/oda-al-mar.webp', 'Pintura de gran formato con formas marinas y olas azules, instalada en un pasillo', 'Formas marinas y olas azules recorren una pintura de gran formato sobre un fondo oscuro. La fotografía muestra la pieza instalada en un pasillo.', 'Maricela de la Toba · Facebook oficial', 'https://www.facebook.com/photo/?fbid=907591534701877', '[{"etiqueta":"Técnica","valor":"Técnica mixta"},{"etiqueta":"Medidas publicadas","valor":"300 × 120 (unidad no indicada)"},{"etiqueta":"Publicación","valor":"18 de enero de 2024"}]'::jsonb, false, 'Vista de instalación publicada por la artista. Falta una fotografía frontal de la pieza.', null, null, null, 8, null, true),
  ((select id from public.series where slug = 'otras-obras'), 'solo-en-africa', 'Solo en África', 'Figurativa', 'Técnica mixta', '/obras/solo-en-africa.webp', 'Dos pinturas de elefantes sobre fondos dorados instaladas en un comedor', 'La artista presenta «Solo en África» mediante una fotografía de pinturas de elefantes instaladas en un comedor.', 'Maricela de la Toba · Facebook oficial', 'https://www.facebook.com/photo/?fbid=907593194701711', '[{"etiqueta":"Técnica","valor":"Técnica mixta"},{"etiqueta":"Medidas publicadas","valor":"100 × 170 (unidad no indicada)"},{"etiqueta":"Publicación","valor":"18 de enero de 2024"}]'::jsonb, false, 'Vista de instalación publicada por la artista. La fuente no precisa si el título corresponde al conjunto o a una de las piezas; se conserva un solo registro, sin separar las pinturas.', null, null, null, 9, null, true),
  ((select id from public.series where slug = 'otras-obras'), 'figuras-con-aves', 'Figuras con aves (conjunto)', 'Figurativa', 'Vista de instalación · dos pinturas', '/obras/figuras-con-aves.webp', 'Dos figuras femeninas rodeadas de aves, en cuadros instalados sobre un sofá', 'Dos pinturas con figuras femeninas y aves aparecen juntas sobre un sofá. La publicación las acompaña con la frase «Deja que la luz toque mi rostro».', 'Maricela de la Toba · Facebook oficial', 'https://www.facebook.com/photo/?fbid=901592855301745', '[{"etiqueta":"Autoría","valor":"Maricela de la Toba"},{"etiqueta":"Publicación","valor":"9 de enero de 2024"}]'::jsonb, true, 'Fotografía del conjunto en su instalación. Se conserva un único registro porque la publicación no identifica cada pintura por separado.', null, null, null, 10, null, true),
  ((select id from public.series where slug = 'otras-obras'), 'payasos', 'Payasos (conjunto)', 'Figurativa', 'Vista de instalación · cuatro pinturas', '/obras/payasos.webp', 'Cuatro pinturas verticales de payasos de ropa colorida sobre una pared azul', 'Cuatro personajes con sombreros y ropa de colores se presentan en pinturas verticales sobre una pared azul.', 'Maricela de la Toba · Facebook oficial', 'https://www.facebook.com/photo/?fbid=901591865301844', '[{"etiqueta":"Autoría","valor":"Maricela de la Toba"},{"etiqueta":"Publicación","valor":"9 de enero de 2024"}]'::jsonb, true, 'Fotografía del conjunto publicada por la artista. Los títulos de las cuatro pinturas no están documentados; se muestran juntas en un solo registro.', null, null, null, 11, null, true),
  ((select id from public.series where slug = 'otras-obras'), 'figuras-con-peces', 'Figuras con peces (conjunto)', 'Figurativa', 'Vista de instalación · dos pinturas', '/obras/figuras-con-peces.webp', 'Dos pinturas con figuras femeninas y peces dorados en una sala', 'Dos figuras femeninas de perfil dialogan con peces en una composición de tonos grises y dorados. La fotografía muestra ambas pinturas instaladas en una sala.', 'Maricela de la Toba · Facebook oficial', 'https://www.facebook.com/photo/?fbid=867173868743644', '[{"etiqueta":"Autoría","valor":"Maricela de la Toba"},{"etiqueta":"Publicación","valor":"19 de noviembre de 2023"}]'::jsonb, true, 'Vista del conjunto en su instalación. Los títulos individuales no están publicados; la fotografía se registra una sola vez.', null, null, null, 12, null, true)
on conflict (slug) do nothing;

commit;

select (select count(*) from public.series) as series, (select count(*) from public.obras) as obras, (select count(*) from public.administradores) as administradores;
