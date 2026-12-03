import type { Lang } from '../i18n/ui';

export const company = {
  legalName: 'Square Security GmbH',
  ceo: 'Adan Mohamed',
  street: 'Agnes-Pockels-Str. 2-4',
  postalCode: '63457',
  city: 'Hanau',
  region: 'Hessen',
  country: 'DE',
  registerCourt: 'Amtsgericht Hanau',
  registerNumber: 'HRB 101364',
  vatId: 'DE335394795',
  phoneE164: '+4915901697207',
  phoneDisplay: '0159 01697207',
  phoneDisplayIntl: '+49 159 01697207',
  email: 'info@square-security.de',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Agnes-Pockels-Str.+2-4%2C+63457+Hanau',
} as const;

export function phoneLabel(lang: Lang): string {
  return lang === 'de' ? company.phoneDisplay : company.phoneDisplayIntl;
}
