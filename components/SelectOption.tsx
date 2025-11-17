// SelectOption - Single option row with checkbox
import { useState } from "react";
import Checkbox from "./Checkbox";

type SelectOptionProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  showBorder?: boolean;
};

const SelectOption = ({
  label,
  checked,
  onChange,
  showBorder = false,
}: SelectOptionProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const handleClick = () => {
    onChange(!checked);
  };

  return (
    <div
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
      className={`flex items-center justify-between py-3 cursor-pointer px-2 transition-colors ${
        showBorder ? "border-b border-gray-200 hover:bg-gray-50" : ""
      }`}
    >
      <span className="text-sm font-normal text-gray-800">{label}</span>
      <Checkbox
        checked={checked}
        onChange={onChange}
        isHovered={isHovered}
        isActive={isActive}
      />
    </div>
  );
};

export default SelectOption;
