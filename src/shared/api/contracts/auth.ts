export type UserDTO = {
  id: string;
  email: string;
  name?: string | null;
  roles?: string[];
  emailVerified?: boolean;
};

export type AuthResponse = {
  user: UserDTO;
  accessToken?: string;
  requiresEmailVerification?: boolean;
};

export type RegisterRequestDTO = {
  email: string;
  password: string;
  name?: string;
};

export type LoginRequestDTO = {
  email: string;
  password: string;
};

export type ErrorResponseDTO = {
  status: number;
  data: {
    message: string;
    errors: string[];
  };
};
