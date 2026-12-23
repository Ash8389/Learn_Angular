export interface User {
  id: number;
  firstName: string;
  lastName: string;
}

export interface UserResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}
