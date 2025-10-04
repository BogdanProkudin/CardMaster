// input.test.tsx
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// eslint-disable-next-line import/no-relative-parent-imports
import styles from "../input.module.scss";

// eslint-disable-next-line import/no-relative-parent-imports
import { Input } from "../input";

describe("Input", () => {
  // обязательные для компонента пропсы: name и errorFieldName
  const defaultProps = {
    placeholder: "Test input",
    name: "email",
    errorFieldName: "",
    // hint тип сложный — в тестах достаточно объекта с message
    hint: { message: "Test error message" } as any,
  };

  describe("rendering", () => {
    it("renders input with correct props", () => {
      render(<Input {...defaultProps} />);

      const input = screen.getByPlaceholderText("Test input");
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute("placeholder", "Test input");
    });

    it("applies custom className", () => {
      render(<Input {...defaultProps} className="custom-class" />);
      const input = screen.getByPlaceholderText("Test input");
      expect(input).toHaveClass("custom-class");
    });

    it("supports HTML input attributes", () => {
      render(
        <Input
          {...defaultProps}
          type="email"
          id="email-input"
          disabled
          autoComplete="email"
        />
      );
      const input = screen.getByPlaceholderText("Test input");
      expect(input).toHaveAttribute("type", "email");
      expect(input).toHaveAttribute("name", "email");
      expect(input).toHaveAttribute("id", "email-input");
      expect(input).toBeDisabled();
    });
  });

  describe("error state", () => {
    it("shows error message when invalid=true and hint.message exists", () => {
      render(<Input {...defaultProps} invalid={true} />);
      const errorMessage = screen.getByText("Test error message");
      expect(errorMessage).toBeInTheDocument();
      expect(errorMessage).toHaveClass(styles.errorMessage);
    });

    it("does not show error message when invalid=false", () => {
      render(<Input {...defaultProps} invalid={false} />);
      expect(screen.queryByText("Test error message")).not.toBeInTheDocument();
    });

    it("applies error class when invalid=true", () => {
      render(<Input {...defaultProps} invalid={true} />);
      const input = screen.getByPlaceholderText("Test input");
      expect(input).toHaveClass(styles.inputError);
    });

    it("applies error class when errorFieldName matches name", () => {
      render(<Input {...defaultProps} errorFieldName="email" />);
      const input = screen.getByPlaceholderText("Test input");
      expect(input).toHaveClass(styles.inputError);
    });

    it("does not apply error class when invalid=false and field name mismatched", () => {
      render(<Input {...defaultProps} invalid={false} errorFieldName="name" />);
      const input = screen.getByPlaceholderText("Test input");
      expect(input).not.toHaveClass(styles.inputError);
    });
  });

  describe("hint handling", () => {
    it("handles empty hint.message", () => {
      render(
        <Input {...defaultProps} invalid={true} hint={{ message: "" } as any} />
      );
      expect(screen.queryByText("Test error message")).not.toBeInTheDocument();
    });

    it("handles null/undefined hint.message", () => {
      render(
        <Input
          {...defaultProps}
          invalid={true}
          hint={{ message: undefined } as any}
        />
      );
      expect(screen.queryByText("Test error message")).not.toBeInTheDocument();

      render(
        <Input
          {...defaultProps}
          invalid={true}
          hint={{ message: null } as any}
        />
      );
      expect(screen.queryByText("Test error message")).not.toBeInTheDocument();
    });
  });

  describe("ref forwarding", () => {
    it("forwards ref to input element", () => {
      const ref = React.createRef<HTMLInputElement>();
      render(<Input {...defaultProps} ref={ref} />);
      expect(ref.current).toBeInstanceOf(HTMLInputElement);
    });
  });

  describe("accessibility", () => {
    it("keeps custom ARIA attributes", () => {
      render(
        <Input {...defaultProps} invalid={true} aria-describedby="error" />
      );
      const input = screen.getByPlaceholderText("Test input");
      expect(input).toHaveAttribute("aria-describedby", "error");
    });

    it("is focusable", async () => {
      render(<Input {...defaultProps} />);
      const input = screen.getByPlaceholderText("Test input");
      await userEvent.click(input);
      expect(input).toHaveFocus();
    });
  });

  describe("styling", () => {
    it("applies base input class", () => {
      render(<Input {...defaultProps} />);
      const input = screen.getByPlaceholderText("Test input");
      expect(input).toHaveClass(styles.input);
    });

    it("applies container class to wrapper", () => {
      render(<Input {...defaultProps} />);
      const container =
        screen.getByPlaceholderText("Test input").parentElement!;
      expect(container).toHaveClass(styles.inputContainer);
    });
  });

  describe("event handling", () => {
    it("calls onChange", async () => {
      const onChange = jest.fn();
      render(<Input {...defaultProps} onChange={onChange} />);
      const input = screen.getByPlaceholderText("Test input");
      await userEvent.type(input, "test value");
      expect(onChange).toHaveBeenCalled();
    });

    it("calls onBlur", async () => {
      const onBlur = jest.fn();
      render(<Input {...defaultProps} onBlur={onBlur} />);
      const input = screen.getByPlaceholderText("Test input");
      await userEvent.click(input);
      await userEvent.tab();
      expect(onBlur).toHaveBeenCalled();
    });
  });
});
