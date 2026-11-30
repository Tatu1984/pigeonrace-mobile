// Single source of truth for white-label branding.
export const brand = {
  name: 'PigeonRace',
  domain: 'pigeonrace.infinititechpartners.com',
  apiUrl: process.env.EXPO_PUBLIC_API_URL || 'https://pigeonrace.infinititechpartners.com/api',
  // TODO: confirm real support mailbox
  supportEmail: 'support@infinititechpartners.com',
  legalEntity: 'Infinititech Partners',
};
