import {
  Activity,
  Baby,
  BedDouble,
  Flower2,
  HeartHandshake,
  HeartPulse,
  Microscope,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';

const ICON_MAP = {
  'maternity-painless-delivery': Baby,
  'uterus-operations': Stethoscope,
  'blocked-fallopian-tube-surgery': Activity,
  'uterine-cancer-screening-treatment': ShieldCheck,
  'video-laparoscopy-hysteroscopy': Microscope,
  'deluxe-and-special-rooms': BedDouble,
  'infertility-treatment-center': HeartHandshake,
  'family-planning-center': Users,
  'sonography-department': ScanLine,
  'menopause-clinic': Flower2,
  'puberty-clinic': Sparkles,
  'gynecology-diagnosis-treatment': HeartPulse,
};

export function ServiceIcon({ id, className = 'h-5 w-5' }) {
  const Icon = ICON_MAP[id] || HeartPulse;
  return <Icon className={className} strokeWidth={1.6} />;
}
