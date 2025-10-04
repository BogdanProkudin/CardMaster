import { signUpSchema, type SignUpInput } from "../schema";

describe("signUpSchema", () => {
  describe("name validation", () => {
    it("should validate correct name", () => {
      const result = signUpSchema.safeParse({
        name: "John",
        email: "john@example.com",
        password: "password123",
      });

      expect(result.success).toBe(true);
    });

    it("should reject name with less than 2 characters", () => {
      const result = signUpSchema.safeParse({
        name: "J",
        email: "john@example.com",
        password: "password123",
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("Минимум 2 символа");
      }
    });

    it("should reject empty name", () => {
      const result = signUpSchema.safeParse({
        name: "",
        email: "john@example.com",
        password: "password123",
      });

      expect(result.success).toBe(false);
    });
  });

  describe("email validation", () => {
    it("should validate correct email", () => {
      const result = signUpSchema.safeParse({
        name: "John",
        email: "john@example.com",
        password: "password123",
      });

      expect(result.success).toBe(true);
    });

    it("should reject invalid email format", () => {
      const result = signUpSchema.safeParse({
        name: "John",
        email: "invalid-email",
        password: "password123",
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("Некорректный email");
      }
    });

    it("should reject empty email", () => {
      const result = signUpSchema.safeParse({
        name: "John",
        email: "",
        password: "password123",
      });

      expect(result.success).toBe(false);
    });
  });

  describe("password validation", () => {
    it("should validate correct password", () => {
      const result = signUpSchema.safeParse({
        name: "John",
        email: "john@example.com",
        password: "password123",
      });

      expect(result.success).toBe(true);
    });

    it("should reject password with less than 6 characters", () => {
      const result = signUpSchema.safeParse({
        name: "John",
        email: "john@example.com",
        password: "12345",
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe("Минимум 6 символов");
      }
    });

    it("should reject empty password", () => {
      const result = signUpSchema.safeParse({
        name: "John",
        email: "john@example.com",
        password: "",
      });

      expect(result.success).toBe(false);
    });
  });

  describe("complete form validation", () => {
    it("should validate complete correct form", () => {
      const validData: SignUpInput = {
        name: "John Doe",
        email: "john.doe@example.com",
        password: "securePassword123",
      };

      const result = signUpSchema.safeParse(validData);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data).toEqual(validData);
      }
    });

    it("should reject form with multiple errors", () => {
      const invalidData = {
        name: "J",
        email: "invalid",
        password: "123",
      };

      const result = signUpSchema.safeParse(invalidData);

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues).toHaveLength(3);
      }
    });
  });

  describe("type inference", () => {
    it("should correctly infer SignUpInput type", () => {
      const data: SignUpInput = {
        name: "Test User",
        email: "test@example.com",
        password: "testPassword123",
      };

      expect(typeof data.name).toBe("string");
      expect(typeof data.email).toBe("string");
      expect(typeof data.password).toBe("string");
    });
  });
});
