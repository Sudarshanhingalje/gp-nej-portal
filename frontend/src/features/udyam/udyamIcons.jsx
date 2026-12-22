import {
  Hammer,
  PartyPopper,
  Shirt,
  Sparkles,
  Sprout,
  Tractor,
  Utensils,
  Volume2,
  Wrench,
} from 'lucide-react';

const CATEGORY_ICONS = {
  food: Utensils,
  garments: Shirt,
  craft: Sparkles,
  events: PartyPopper,
  technical: Wrench,
  other: Sprout,
};

const SERVICE_ICONS = {
  'Tents & decoration': PartyPopper,
  'Sound systems': Volume2,
  'Tractors & farming': Tractor,
  'Construction services': Hammer,
};

export function UdyamCategoryIcon({ id, size = 22 }) {
  const Icon = CATEGORY_ICONS[id] || Sprout;
  return <Icon size={size} aria-hidden="true" />;
}

export function UdyamServiceIcon({ nameEn, size = 18 }) {
  const Icon = SERVICE_ICONS[nameEn] || Wrench;
  return <Icon size={size} aria-hidden="true" />;
}
