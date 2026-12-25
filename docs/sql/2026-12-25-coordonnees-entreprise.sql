-- À exécuter UNE FOIS sur la base de PRODUCTION, AVANT de déployer (le push de schéma Payload y est
-- désactivé). Ajoute les nouveaux champs des « Coordonnées de l'entreprise ».
BEGIN;

ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS vat_number character varying,
  ADD COLUMN IF NOT EXISTS ape_code character varying,
  ADD COLUMN IF NOT EXISTS activity_start character varying,
  ADD COLUMN IF NOT EXISTS publication_director character varying,
  ADD COLUMN IF NOT EXISTS insurance_insurer character varying,
  ADD COLUMN IF NOT EXISTS insurance_policy_number character varying,
  ADD COLUMN IF NOT EXISTS whatsapp character varying,
  ADD COLUMN IF NOT EXISTS service_area character varying,
  ADD COLUMN IF NOT EXISTS shop_enabled boolean DEFAULT false;

-- Champs de l'hébergeur devenus facultatifs
ALTER TABLE public.site_settings
  ALTER COLUMN hosting_provider_name DROP NOT NULL,
  ALTER COLUMN hosting_provider_address DROP NOT NULL,
  ALTER COLUMN hosting_provider_phone DROP NOT NULL;

-- Plus de valeurs factices par défaut
ALTER TABLE public.site_settings
  ALTER COLUMN legal_name DROP DEFAULT,
  ALTER COLUMN brand_name DROP DEFAULT,
  ALTER COLUMN telephone DROP DEFAULT,
  ALTER COLUMN email DROP DEFAULT,
  ALTER COLUMN address_street DROP DEFAULT,
  ALTER COLUMN address_postal_code DROP DEFAULT,
  ALTER COLUMN address_city DROP DEFAULT,
  ALTER COLUMN legal_form DROP DEFAULT,
  ALTER COLUMN founding_year DROP DEFAULT,
  ALTER COLUMN siret DROP DEFAULT,
  ALTER COLUMN rcs_number DROP DEFAULT,
  ALTER COLUMN rcs_city DROP DEFAULT,
  ALTER COLUMN capital_social DROP DEFAULT,
  ALTER COLUMN hosting_provider_name DROP DEFAULT,
  ALTER COLUMN hosting_provider_address DROP DEFAULT,
  ALTER COLUMN hosting_provider_phone DROP DEFAULT,
  ALTER COLUMN hosting_deployment_tool DROP DEFAULT;

CREATE TABLE IF NOT EXISTS public.site_settings_activities (
  _order integer NOT NULL,
  _parent_id integer NOT NULL
    CONSTRAINT site_settings_activities_parent_id_fk REFERENCES public.site_settings(id) ON DELETE CASCADE,
  id character varying NOT NULL CONSTRAINT site_settings_activities_pkey PRIMARY KEY,
  label character varying NOT NULL,
  href character varying NOT NULL
);
CREATE INDEX IF NOT EXISTS site_settings_activities_order_idx ON public.site_settings_activities (_order);
CREATE INDEX IF NOT EXISTS site_settings_activities_parent_id_idx ON public.site_settings_activities (_parent_id);

COMMIT;
