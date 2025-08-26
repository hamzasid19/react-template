import type { ButtonProps } from "@/Types/ComponentTypes";
import { disabledClasses } from "@/Utils/Classes";

const Button: React.FC<ButtonProps> = ({
  btnText,
  type,
  disable,
  variant,
  children,
  extraClasses,
  handleClick,
}) => {
  switch (variant) {
    case "primary":
      return (
        <button
          type={type}
          disabled={disable}
          className={`${extraClasses} ${disabledClasses}`}
          onClick={handleClick}
        >
          {btnText}
          {children}
        </button>
      );

    case "secondary": {
      return (
        <button
          type={type}
          disabled={disable}
          className={`${extraClasses} ${disabledClasses}`}
          onClick={handleClick}
        >
          {btnText}
          {children}
        </button>
      );
    }
    default: {
      return (
        <button
          type={type}
          disabled={disable}
          onClick={handleClick}
          className={`${extraClasses} ${disabledClasses}`}
        >
          {btnText}
          {children}
        </button>
      );
    }
  }
};

export default Button;
