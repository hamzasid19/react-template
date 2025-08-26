import type { ContainerProps } from "@/Types/ComponentTypes";
import type React from "react";

const Container: React.FC<ContainerProps> = ({
  children,
  extraClasses = "",
}) => {
  return (
    <div
      className={`mx-auto w-[100%] max-w-[1280px] px-5 xl:px-0 ${extraClasses} `}
    >
      {children}
    </div>
  );
};

export default Container;
