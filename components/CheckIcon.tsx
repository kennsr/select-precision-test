// CheckIcon - Pure presentational icon component
type CheckIconProps = {
  color?: string;
};

const CheckIcon = ({ color = "white" }: CheckIconProps) => {
  return (
    <svg
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      width="16"
      height="11"
      viewBox="0 0 18 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0.5 7.1L6.53451 12.4672C6.55497 12.4854 6.58626 12.4837 6.6047 12.4635L17.5 0.5"
        stroke={color}
        strokeLinecap="round"
      />
    </svg>
  );
};

export default CheckIcon;
