-- Données de l'entreprise (mêmes valeurs que scripts/company-info.json).
-- À exécuter sur la production APRÈS 2026-12-25-coordonnees-entreprise.sql.
BEGIN;

INSERT INTO public.site_settings (legal_name, brand_name, telephone, whatsapp, email, address_street, address_postal_code, address_city, address_country, service_area, legal_form, capital_social, rcs_number, rcs_city, siret, vat_number, ape_code, publication_director, activity_start, founding_year, insurance_insurer, insurance_policy_number, hosting_provider_name, hosting_provider_address, updated_at, created_at)
SELECT 'Gestion Immobilière & Consulting', 'GIC Constructions', '+33616400525', '+33616400525', 'support@gicbtp.com', '81 avenue Pasteur', '91330', 'Yerres', 'FR', 'Essonne et Île-de-France', 'SASU (société par actions simplifiée à associé unique)', '1 200 €', '880 578 547', 'Evry', '880 578 547 00015', 'FR17 880578547', '4399C', 'Antonio Rocha, Président', 'novembre 2019', 2019, 'MAAF Assurances', '191042561', 'Hostinger International Ltd.', '61 Lordou Vironos Street, 6023 Larnaca, Chypre', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM public.site_settings);

UPDATE public.site_settings SET
  legal_name = 'Gestion Immobilière & Consulting',
  brand_name = 'GIC Constructions',
  telephone = '+33616400525',
  whatsapp = '+33616400525',
  email = 'support@gicbtp.com',
  address_street = '81 avenue Pasteur',
  address_postal_code = '91330',
  address_city = 'Yerres',
  address_country = 'FR',
  service_area = 'Essonne et Île-de-France',
  legal_form = 'SASU (société par actions simplifiée à associé unique)',
  capital_social = '1 200 €',
  rcs_number = '880 578 547',
  rcs_city = 'Evry',
  siret = '880 578 547 00015',
  vat_number = 'FR17 880578547',
  ape_code = '4399C',
  publication_director = 'Antonio Rocha, Président',
  activity_start = 'novembre 2019',
  founding_year = 2019,
  insurance_insurer = 'MAAF Assurances',
  insurance_policy_number = '191042561',
  hosting_provider_name = 'Hostinger International Ltd.',
  hosting_provider_address = '61 Lordou Vironos Street, 6023 Larnaca, Chypre',
  -- efface l'ancien texte « À VALIDER » sans toucher à un numéro saisi dans /admin
  hosting_provider_phone = CASE WHEN hosting_provider_phone LIKE '%VALIDER%' THEN '' ELSE hosting_provider_phone END,
  shop_enabled = false,
  updated_at = now();

DELETE FROM public.site_settings_social_links;
INSERT INTO public.site_settings_social_links (_order, _parent_id, id, platform, url)
SELECT v.o, s.id, md5(random()::text), v.platform::enum_site_settings_social_links_platform, v.url
FROM public.site_settings s, (VALUES
  (1, 'instagram', 'https://www.instagram.com/gic.constructions/'),
  (2, 'youtube', 'https://www.youtube.com/@gic.constructions')
) AS v(o, platform, url);

DELETE FROM public.site_settings_activities;
INSERT INTO public.site_settings_activities (_order, _parent_id, id, label, href)
SELECT v.o, s.id, md5(random()::text), v.label, v.href
FROM public.site_settings s, (VALUES
  (1, 'Rénovation intérieure', '/renovation-interieure'),
  (2, 'Aménagements extérieurs', '/vrd-amenagements-exterieurs'),
  (3, 'Travaux publics et VRD', '/vrd-amenagements-exterieurs#vrd')
) AS v(o, label, href);

COMMIT;
