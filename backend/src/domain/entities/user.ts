export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'WORKER' | 'RECRUITER' | 'ADMIN';
  createdAt: Date;
  updatedAt: Date;
}
