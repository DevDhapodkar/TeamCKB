import { FileText, Award, Shield, BadgeCheck } from 'lucide-react';

export const CERTIFICATION_CONFIG = {
  '80G': {
    label: '80G',
    icon: FileText,
    colors: {
      bg: 'bg-primary-500/10',
      bgHover: 'hover:bg-primary-500/20',
      bgSubtle: 'bg-primary-500/15',
      border: 'border-primary-500/30',
      text: 'text-primary-400',
      shadow: 'shadow-[0_0_20px_rgba(14,165,233,0.1)]'
    }
  },
  '12A': {
    label: '12A',
    icon: Award,
    colors: {
      bg: 'bg-accent-500/10',
      bgHover: 'hover:bg-accent-500/20',
      bgSubtle: 'bg-accent-500/15',
      border: 'border-accent-500/30',
      text: 'text-accent-400',
      shadow: 'shadow-[0_0_20px_rgba(217,70,239,0.1)]'
    }
  },
  'NITI Aayog': {
    label: 'NITI Aayog',
    icon: Shield,
    colors: {
      bg: 'bg-emerald-500/10',
      bgHover: 'hover:bg-emerald-500/20',
      bgSubtle: 'bg-emerald-500/15',
      border: 'border-emerald-500/30',
      text: 'text-emerald-400',
      shadow: 'shadow-[0_0_20px_rgba(16,185,129,0.1)]'
    }
  },
  'NGO Darpan': {
    label: 'NGO Darpan',
    icon: BadgeCheck,
    colors: {
      bg: 'bg-rose-500/10',
      bgHover: 'hover:bg-rose-500/20',
      bgSubtle: 'bg-rose-500/15',
      border: 'border-rose-500/30',
      text: 'text-rose-400',
      shadow: 'shadow-[0_0_20px_rgba(244,63,94,0.1)]'
    }
  },
  'default': {
    label: 'Verified',
    icon: BadgeCheck,
    colors: {
      bg: 'bg-primary-500/10',
      bgHover: 'hover:bg-primary-500/20',
      bgSubtle: 'bg-primary-500/15',
      border: 'border-primary-500/20',
      text: 'text-primary-400',
      shadow: 'shadow-[0_0_20px_rgba(14,165,233,0.1)]'
    }
  }
};

export const getCertConfig = (certName) => {
  if (typeof certName !== 'string') return CERTIFICATION_CONFIG.default;
  
  const normalized = certName.toUpperCase();
  if (normalized.includes('80G')) return CERTIFICATION_CONFIG['80G'];
  if (normalized.includes('12A')) return CERTIFICATION_CONFIG['12A'];
  if (normalized.includes('NITI') || normalized.includes('AAYOG')) return CERTIFICATION_CONFIG['NITI Aayog'];
  if (normalized.includes('DARPAN')) return CERTIFICATION_CONFIG['NGO Darpan'];
  
  return {
    ...CERTIFICATION_CONFIG.default,
    label: certName
  };
};
