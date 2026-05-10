export interface Lead {
  id: string;
  nombre: string;
  email: string | null;
  telefono: string | null;
  canal: string;
  channel_user_id: string;
  producto_interes_id: string | null;
  producto_interes?: string;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  rol: 'user' | 'assistant' | 'system';
  contenido: string;
  created_at: string;
}

export interface Conversation {
  id: string;
  lead_id: string;
  lead_nombre: string;
  lead_email: string | null;
  canal: string;
  estado: 'activa' | 'agendada' | 'abandonada' | 'cerrada';
  total_mensajes: number;
  started_at: string;
  ultima_actividad: string;
}

export interface Appointment {
  id: string;
  lead_id: string;
  lead_nombre: string;
  lead_email: string;
  product_id: string;
  producto: string;
  closer_id: string;
  closer: string;
  scheduled_at: string;
  google_event_id: string | null;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no_show';
  created_at: string;
}

export interface Metrics {
  total_leads: number;
  total_citas: number;
  citas_pendientes: number;
  citas_completadas: number;
  tasa_conversion: number;
  leads_por_dia: { fecha: string; total: number }[];
}