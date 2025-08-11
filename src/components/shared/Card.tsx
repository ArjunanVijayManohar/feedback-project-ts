import { type ReactNode } from "react";

const Card = ({
  children,
  reverse,
}: {
  children: ReactNode;
  reverse: boolean;
}) => {
  return <div className={`card ${reverse && "reverse"}`}>{children}</div>;
};

export default Card;
