export type UserRole = 'user' | 'konselor' | 'admin';
export type AppointmentStatus = 'pending' | 'approved' | 'rejected';
export type AppointmentMethod = 'daring' | 'luring';
export type ChatSessionStatus = 'active' | 'ended';
export type LocationCategory =
  | 'dinas_sosial'
  | 'panti_rehabilitasi'
  | 'rumah_sakit'
  | 'pusat_krisis'
  | 'lembaga_perlindungan_anak'
  | 'posko_bencana';
export type NotificationType = 'appointment_approved' | 'appointment_rejected' | 'system';

export interface Profile {
  id: string;
  full_name: string;
  phone: string | null;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
}

export interface ServiceProvider {
  id: string;
  profile_id: string;
  specialization: string[];
  institution: string | null;
  bio: string | null;
  is_online: boolean;
  last_online_at: string | null;
  profiles?: Profile;
}

export interface ChatSession {
  id: string;
  user_id: string;
  provider_id: string;
  channel_name: string;
  status: ChatSessionStatus;
  started_at: string;
  ended_at: string | null;
  service_providers?: ServiceProvider;
}

export interface ChatMessage {
  id: string;
  sender_id: string;
  sender_name: string;
  content: string;
  sent_at: string;
}

export interface Appointment {
  id: string;
  user_id: string;
  provider_id: string | null;
  method: AppointmentMethod;
  scheduled_at: string;
  topic: string | null;
  location_note: string | null;
  meeting_link: string | null;
  status: AppointmentStatus;
  rejection_note: string | null;
  created_at: string;
  updated_at: string;
  profiles?: Profile;
  service_providers?: ServiceProvider;
}

export interface Location {
  id: string;
  name: string;
  category: LocationCategory;
  address: string;
  phone: string | null;
  latitude: number;
  longitude: number;
  operational_hours: string | null;
  distance_meters?: number;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  body: string;
  type: NotificationType;
  reference_id: string | null;
  is_read: boolean;
  created_at: string;
}

// Helper type for online counselor list
export interface OnlineConselor {
  id: string;
  specialization: string[];
  institution: string | null;
  bio: string | null;
  profiles: {
    full_name: string;
    avatar_url: string | null;
  };
}

// Category display mapping
export const CATEGORY_LABELS: Record<LocationCategory, string> = {
  dinas_sosial: 'Dinas Sosial',
  panti_rehabilitasi: 'Panti Rehabilitasi',
  rumah_sakit: 'Rumah Sakit',
  pusat_krisis: 'Pusat Krisis',
  lembaga_perlindungan_anak: 'Lembaga Perlindungan Anak',
  posko_bencana: 'Posko Bencana',
};

export const CATEGORY_COLORS: Record<LocationCategory, string> = {
  dinas_sosial: '#06B6D4',
  panti_rehabilitasi: '#8B5CF6',
  rumah_sakit: '#EF4444',
  pusat_krisis: '#F59E0B',
  lembaga_perlindungan_anak: '#10B981',
  posko_bencana: '#F97316',
};
