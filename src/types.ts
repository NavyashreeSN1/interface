export enum UserRole {
  Employee = 'Employee',
  Manager = 'Manager',
  Stakeholder = 'Stakeholder',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}
