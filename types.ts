
export type Role = 'STUDENT' | 'WARDEN' | 'GATEKEEPER' | 'ADMIN';

export type TicketStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'OUT' | 'RETURNED' | 'LATE' | 'EMERGENCY';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  hostelBlock?: string;
  roomNumber?: string;
  phone?: string;
  password?: string; // In a real app, never store plain text
}

export interface Ticket {
  id: string;
  studentId: string;
  studentName: string;
  studentRoom: string;
  reason: string;
  destination: string;
  emergencyContact: string;
  exitDate: string; // ISO string
  returnDate: string; // ISO string
  status: TicketStatus;
  requestedAt: string;
  approvedBy?: string;
  remarks?: string;
  actualExitTime?: string;
  actualReturnTime?: string;
  isEmergency?: boolean;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  user: string;
  role: Role;
  action: string;
  details: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface DashboardStats {
  total: number;
  approved: number;
  pending: number;
  rejected: number;
  outNow: number;
}

export interface MessMenu {
  date: string;
  breakfast: string;
  lunch: string;
  snacks: string;
  dinner: string;
}

export interface LaundryTiming {
  days: string;
  startTime: string;
  endTime: string;
}
