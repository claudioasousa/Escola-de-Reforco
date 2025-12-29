
import { User, UserRole, Student, Teacher, Class, Payment, PaymentStatus } from '../types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Admin EduBoost', email: 'admin@eduboost.com', role: UserRole.ADMIN },
  { id: '2', name: 'Professor Carlos', email: 'carlos@eduboost.com', role: UserRole.TEACHER },
  { id: '3', name: 'Responsável Maria', email: 'maria@email.com', role: UserRole.PARENT },
];

export const MOCK_STUDENTS: Student[] = [
  { id: '101', name: 'João Silva', age: 10, school: 'Colégio Alpha', grade: '5º Ano', parentId: '3', subjects: ['Matemática', 'Português'] },
  { id: '102', name: 'Ana Oliveira', age: 12, school: 'Escola Central', grade: '7º Ano', parentId: '3', subjects: ['Ciências', 'História'] },
  { id: '103', name: 'Pedro Santos', age: 8, school: 'Jardim Primavera', grade: '3º Ano', parentId: '4', subjects: ['Matemática'] },
];

export const MOCK_TEACHERS: Teacher[] = [
  { id: '1', name: 'Carlos Alberto', email: 'carlos@eduboost.com', subjects: ['Matemática', 'Física'] },
  { id: '2', name: 'Juliana Mendes', email: 'juliana@eduboost.com', subjects: ['Português', 'Inglês'] },
];

export const MOCK_CLASSES: Class[] = [
  { id: 'c1', subject: 'Matemática', teacherId: '1', studentId: '101', date: '2024-05-20', time: '14:00', duration: 60, status: 'COMPLETED', notes: 'João demonstrou facilidade com frações.', attendance: true },
  { id: 'c2', subject: 'Português', teacherId: '2', studentId: '101', date: '2024-05-21', time: '15:30', duration: 60, status: 'SCHEDULED' },
  { id: 'c3', subject: 'Ciências', teacherId: '1', studentId: '102', date: '2024-05-20', time: '16:00', duration: 90, status: 'SCHEDULED' },
];

export const MOCK_PAYMENTS: Payment[] = [
  { id: 'p1', studentId: '101', amount: 450, dueDate: '2024-05-10', status: PaymentStatus.PAID, description: 'Mensalidade Maio' },
  { id: 'p2', studentId: '102', amount: 450, dueDate: '2024-05-10', status: PaymentStatus.PENDING, description: 'Mensalidade Maio' },
  { id: 'p3', studentId: '103', amount: 300, dueDate: '2024-04-10', status: PaymentStatus.OVERDUE, description: 'Mensalidade Abril' },
];
