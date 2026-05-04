import React, { ReactNode } from "react";
type Props = {
  children?: ReactNode;
  className?: string;
};

const Container = ({ children, className }: Props) => {
  return <div className={` max-w-11/12 mx-auto ${className}`}>{children}</div>;
};

export default Container;
