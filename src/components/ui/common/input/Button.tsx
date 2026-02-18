import SpinnerLoader from "../Spinner";
type Props = {
  disableStyle?: boolean;
  text: string;
  type?: "button" | "reset" | "submit";
  outline?: boolean;
  className?: string;
  children?: React.ReactNode;
  wide?: boolean;
  disabled?: boolean;
  btnStyle?:
  | "btn-info"
  | "btn-success"
  | "btn-warning"
  | "btn-error"
  | "btn-normal";
  onClick?: React.MouseEventHandler | undefined;
  isLoading?: boolean
  active?: boolean
};
const Button = (props: Props) => {
  const {
    text,
    type = "button",
    className,
    children,
    outline,
    btnStyle,
    disabled,
    onClick,
    isLoading,
    active, disableStyle
  } = props;
  const defaultBg = "linear-gradient(50deg, rgb(61, 68, 193), rgb(68, 68, 252) 48%, rgb(61, 68, 193))";
  const bgColr = active ? defaultBg : active !== undefined ? "linear-gradient(50deg, #ffffff, #f5f5f5 48%, #ffffff)" : defaultBg;
  const textColor = active ? "white" : active !== undefined ? 'black' : 'white';
  const customStyle = disableStyle
    ? undefined
    : {
      background: bgColr,
      color: textColor,
      cursor: "pointer"
    };
  return (
    <button
      // eslint-disable-next-line react/button-has-type
      type={type}
      onClick={onClick}
      disabled={isLoading ?? disabled}
      className={`cursor-pointer min-h-min rounded-[8px] justify-center text-white font-medium sm:px-6 px-4 sm:py-3 py-2.5 text-center ${className}  normal-case ${outline ? "btn-outline" : ""} ${btnStyle ? btnStyle : ""}`}
      style={customStyle} 
    >
      {children}
      {isLoading ? <SpinnerLoader /> : text}
    </button>
  );
};

export default Button;
