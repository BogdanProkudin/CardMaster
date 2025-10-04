export type ErrorResponse = {
  status: number;
  data: {
    message: string;
    errors: string[];
  };
};

export type CommonErrorType = {
  message: string;
};
