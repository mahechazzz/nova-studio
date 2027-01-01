import type { Skin } from '../../engine/types';

export const SKINS: Skin[] = [
  {
    id: 'classic',
    name: 'Clásico',
    accessory: 'none',
    colors: { body: '#1E1E1C', accent: '#D97757', detail: '#9C9A92' },
  },
  {
    id: 'solar',
    name: 'Solar',
    accessory: 'glasses',
    colors: { body: '#2A2A27', accent: '#D97757', detail: '#E8B970' },
  },
  {
    id: 'coder',
    name: 'Coder',
    accessory: 'cap',
    colors: { body: '#1E1E1C', accent: '#7FC98A', detail: '#9C9A92' },
  },
  {
    id: 'audio',
    name: 'Audio',
    accessory: 'headphones',
    colors: { body: '#1E1E1C', accent: '#C46A4A', detail: '#9C9A92' },
  },
  {
    id: 'royal',
    name: 'Real',
    accessory: 'crown',
    colors: { body: '#2A1F2E', accent: '#B08D5B', detail: '#C9B49C' },
  },
];

export function skinById(id: string): Skin {
  return SKINS.find((s) => s.id === id) ?? SKINS[0];
}
