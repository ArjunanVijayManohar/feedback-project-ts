import { type ReactNode } from "react";

const Button = ({
  children,
  version,
  type,
  isDisabled,
}: {
  children: ReactNode;
  version: string;
  type?: "button" | "submit" | "reset";
  isDisabled: boolean;
}) => {
  return (
    <button type={type} disabled={isDisabled} className={`btn btn-${version}`}>
      {children}
    </button>
  );
};

export default Button;
