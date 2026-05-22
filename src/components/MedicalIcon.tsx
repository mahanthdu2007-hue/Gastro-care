import React from 'react';
import {
  Activity,
  ShieldAlert,
  Eye,
  Shield,
  Scissors,
  HeartPulse,
  Sparkles,
  UserCheck,
  Star,
  CheckCircle,
  ShieldCheck,
  Heart,
  Award,
  Zap,
  MessageCircle,
  Users,
  Database,
  Phone,
  Clock,
  MapPin,
  Calendar,
  Send,
  Check,
  ChevronLeft,
  ChevronRight,
  Info,
  Menu,
  X,
  Stethoscope,
  ArrowRight,
  Sparkle
} from 'lucide-react';

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  Activity,
  ShieldAlert,
  Eye,
  Shield,
  Scissors,
  HeartPulse,
  Sparkles,
  UserCheck,
  Star,
  CheckCircle,
  ShieldCheck,
  Heart,
  Award,
  Zap,
  MessageCircle,
  Users,
  Database,
  Phone,
  Clock,
  MapPin,
  Calendar,
  Send,
  Check,
  ChevronLeft,
  ChevronRight,
  Info,
  Menu,
  X,
  Stethoscope,
  ArrowRight,
  Sparkle
};

interface MedicalIconProps {
  name: string;
  className?: string;
}

export const MedicalIcon: React.FC<MedicalIconProps> = ({ name, className }) => {
  const IconComponent = icons[name];
  if (!IconComponent) {
    // Return a default icon if not found
    return <Activity className={className} />;
  }
  return <IconComponent className={className} />;
};
