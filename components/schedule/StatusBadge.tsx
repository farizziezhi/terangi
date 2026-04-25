import { Badge } from '@/components/ui/Badge';
import type { AppointmentStatus } from '@/types';

interface StatusBadgeProps {
  status: AppointmentStatus;
}

const STATUS_MAP: Record<AppointmentStatus, { label: string; variant: 'success' | 'warning' | 'danger' }> = {
  pending: { label: 'Menunggu', variant: 'warning' },
  approved: { label: 'Disetujui', variant: 'success' },
  rejected: { label: 'Ditolak', variant: 'danger' },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_MAP[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
