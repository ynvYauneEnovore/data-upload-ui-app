export interface User {
  id: string;
  username: string;
  email: string;
  roles: string[];
}

export interface Credentials {
  username: string;
  password: string;
}

export interface RegisterData extends Credentials {
  email: string;
}

export interface LoginResponse {
  user: User;
}

export interface CreateUserDto {
  frist_name: string;
  last_name: string;
  email: string;
  password: string;
  cellphone: string;
  address: string;
  role?: string;
}
