// SelectList - Scrollable list of options
import SelectOption from "./SelectOption";

type Option = {
  label: string;
  value: string;
};

type SelectListProps = {
  options: Option[];
  selectedValues: string[];
  onToggleOption: (value: string, checked: boolean) => void;
};

const SelectList = ({
  options,
  selectedValues,
  onToggleOption,
}: SelectListProps) => {
  return (
    <div className="flex-1 overflow-y-auto mb-5 border-b border-gray-200">
      {options.map((option) => (
        <SelectOption
          key={option.value}
          label={option.label}
          checked={selectedValues.includes(option.value)}
          onChange={(checked) => onToggleOption(option.value, checked)}
        />
      ))}
    </div>
  );
};

export default SelectList;
