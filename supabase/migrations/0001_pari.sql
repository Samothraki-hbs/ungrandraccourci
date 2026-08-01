-- ---------------------------------------------------------------------------
-- Pari box-office « Un Grand Raccourci »
--
-- Migration idempotente : peut être rejouée sans erreur.
--
-- La clé anon Supabase est PUBLIQUE (elle est livrée dans le bundle navigateur).
-- N’importe qui peut donc appeler PostgREST directement, sans passer par le
-- Route Handler. Deux conséquences, toutes deux traitées ici :
--
--   1. Le rôle `anon` n’a PAS le droit d’écrire. Le seul chemin d’insertion
--      est `app/api/pari/route.ts`, qui écrit avec `SUPABASE_SERVICE_ROLE_KEY`
--      (variable strictement serveur) après avoir vérifié la date de clôture.
--      Sans cela, n’importe qui pourrait insérer un pari gagnant APRÈS la
--      publication des vrais chiffres.
--   2. Les contraintes CHECK ne sont pas un doublon de la validation
--      applicative : elles en sont le vrai garde-fou. La date de clôture en
--      fait partie — c’est une invariante de la base, pas une règle d’écran.
-- ---------------------------------------------------------------------------

create extension if not exists "pgcrypto";

create table if not exists public.pari (
  id                uuid primary key default gen_random_uuid(),
  pseudo            text        not null,
  -- Personnage choisi comme photo de profil (un des quatre rôles principaux).
  avatar            text        not null default 'corentin',
  halles_9h         int         not null,
  premier_jour      int         not null,
  premiere_semaine  int         not null,
  total             int         not null,
  created_at        timestamptz not null default now()
);

-- Rejouable sur une base créée avant l’ajout des avatars.
alter table public.pari
  add column if not exists avatar text not null default 'corentin';

-- --------------------------------------------------------------------------
-- Contraintes : pseudo, bornes des réponses, date de clôture.
-- (ajoutées via DO pour rester rejouables — `add constraint if not exists`
--  n’existe pas en PostgreSQL)
-- --------------------------------------------------------------------------

do $$
begin
  -- L’avatar doit être un des quatre personnages : la clé anon est publique,
  -- donc la base refuse elle-même une valeur inventée.
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.pari'::regclass and conname = 'pari_avatar_check'
  ) then
    alter table public.pari
      add constraint pari_avatar_check
      check (avatar in ('corentin', 'louise', 'maeva', 'gregoire'));
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.pari'::regclass and conname = 'pari_pseudo_length_check'
  ) then
    alter table public.pari
      add constraint pari_pseudo_length_check
      check (char_length(pseudo) between 2 and 24);
  end if;

  -- Le pseudo est stocké normalisé (sans espaces de bord, espaces internes
  -- compactés) — exactement ce que fait `normalizePseudo` dans
  -- lib/pari-scoring.ts. Sans cette contrainte, « Bob » et « Bob  » passent
  -- l’index unique sur lower(pseudo) et s’affichent à l’identique.
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.pari'::regclass and conname = 'pari_pseudo_normalized_check'
  ) then
    alter table public.pari
      add constraint pari_pseudo_normalized_check
      check (pseudo = regexp_replace(btrim(pseudo), '\s+', ' ', 'g'));
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.pari'::regclass and conname = 'pari_halles_9h_range_check'
  ) then
    alter table public.pari
      add constraint pari_halles_9h_range_check
      check (halles_9h between 0 and 20000000);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.pari'::regclass and conname = 'pari_premier_jour_range_check'
  ) then
    alter table public.pari
      add constraint pari_premier_jour_range_check
      check (premier_jour between 0 and 20000000);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.pari'::regclass and conname = 'pari_premiere_semaine_range_check'
  ) then
    alter table public.pari
      add constraint pari_premiere_semaine_range_check
      check (premiere_semaine between 0 and 20000000);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.pari'::regclass and conname = 'pari_total_range_check'
  ) then
    alter table public.pari
      add constraint pari_total_range_check
      check (total between 0 and 20000000);
  end if;

  -- Clôture des paris : 12 août 2026, minuit heure de Paris (= DEADLINE_ISO
  -- dans lib/pari-scoring.ts). Aucune ligne ne peut naître après cette date,
  -- quel que soit le rôle utilisé — service_role contourne RLS, pas les CHECK.
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.pari'::regclass and conname = 'pari_deadline_check'
  ) then
    alter table public.pari
      add constraint pari_deadline_check
      check (created_at < timestamptz '2026-08-12T00:00:00+02:00');
  end if;
end
$$;

-- --------------------------------------------------------------------------
-- Un seul pari par pseudo, sans tenir compte de la casse.
-- --------------------------------------------------------------------------

create unique index if not exists pari_pseudo_lower_key
  on public.pari (lower(pseudo));

create index if not exists pari_created_at_idx
  on public.pari (created_at);

-- --------------------------------------------------------------------------
-- RLS : lecture publique, écriture réservée au serveur.
--
-- AUCUNE politique insert, update ni delete → la clé anon publique ne peut
-- que lire. Les paris sont déposés par le Route Handler avec la clé de
-- service (`SUPABASE_SERVICE_ROLE_KEY`), qui contourne RLS ; c’est là, et
-- seulement là, qu’est vérifiée la date de clôture côté application.
-- --------------------------------------------------------------------------

alter table public.pari enable row level security;

drop policy if exists "pari_select_anon" on public.pari;
create policy "pari_select_anon"
  on public.pari
  for select
  to anon, authenticated
  using (true);

-- Retire l’ancienne politique d’insertion publique si la migration a déjà
-- été jouée dans sa version précédente.
drop policy if exists "pari_insert_anon" on public.pari;

revoke insert, update, delete on public.pari from anon, authenticated;
grant select on public.pari to anon, authenticated;
grant select, insert on public.pari to service_role;
