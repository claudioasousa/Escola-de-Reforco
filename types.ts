
export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  PARENT = 'PARENT',
  STUDENT = 'STUDENT'
}

export enum PaymentStatus {
  PAID = 'PAGO',
  PENDING = 'PENDENTE',
  OVERDUE = 'ATRASADO'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Student {
  id: string;
  name: string;
  age: number;
  school: string;
  grade: string;
  parentId: string;
  subjects: string[];
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  subjects: string[];
  bio?: string;
}

export interface Class {
  id: string;
  subject: string;
  teacherId: string;
  studentId: string;
  date: string;
  time: string;
  duration: number; // minutes
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
  notes?: string;
  attendance?: boolean;
}

export interface Payment {
  id: string;
  studentId: string;
  amount: number;
  dueDate: string;
  status: PaymentStatus;
  description: string;
}

export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  pendingPayments: number;
  classesToday: number;
  monthlyRevenue: number;
}
