export const getFieldErrorFromApi = (apiError: string | null) => {
  if (!apiError) {
    return "";
  }

  switch (apiError) {
    case "Email already in use":
      return "email";

    case "Username already in use":
      return "name";

    case "Invalid email or password":
      return "*";

    default:
      return "";
  }
};
