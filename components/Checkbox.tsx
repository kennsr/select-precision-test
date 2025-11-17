// Checkbox - render checkbox with check state
import CheckIcon from "./CheckIcon";

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  isHovered?: boolean;
  isActive?: boolean;
};

const Checkbox = ({
  checked,
  onChange,
  isHovered = false,
  isActive = false,
}: CheckboxProps) => {
  const showHoverState = isHovered && !checked;
  const showCheckedHover = isHovered && checked;

  return (
    <div className="relative w-[23px] h-[23px]">
      {isActive && (
        <div
          className="absolute inset-0 rounded-md pointer-events-none"
          style={{
            backgroundColor: checked
              ? "rgba(36, 105, 246, 0.1)"
              : "rgba(205, 205, 205, 0.1)",
            transform: "scale(1.25)",
          }}
        />
      )}
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className={`w-[23px] h-[23px] rounded-md border border-[#CDCDCD] cursor-pointer opacity-60 appearance-none checked:bg-[#2469F6] checked:border-[#2469F6] checked:opacity-100 ${
          showHoverState ? "bg-white" : ""
        }`}
      />
      {showCheckedHover && (
        <div
          className="absolute inset-0 rounded-md pointer-events-none"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.2)",
          }}
        />
      )}
      {checked && <CheckIcon color="white" />}
      {showHoverState && <CheckIcon color="#CDCDCD" />}
    </div>
  );
};

export default Checkbox;
