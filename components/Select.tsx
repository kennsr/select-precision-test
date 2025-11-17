// Select - Manages selection state and coordinates child components
"use client";

import { useState } from "react";
import SelectOption from "./SelectOption";
import SelectList from "./SelectList";
import Button from "./Button";

type Option = {
  label: string;
  value: string;
};

type SelectProps = {
  options: Option[];
  onSubmit?: (selectedValues: string[]) => void;
};

const Select = ({ options, onSubmit }: SelectProps) => {
  const [selectedValues, setSelectedValues] = useState<string[]>([]);

  const isAllSelected = selectedValues.length === options.length;

  const handleToggleAll = (checked: boolean) => {
    if (checked) {
      setSelectedValues(options.map((option) => option.value));
    } else {
      setSelectedValues([]);
    }
  };

  const handleToggleOption = (value: string, checked: boolean) => {
    if (checked) {
      setSelectedValues([...selectedValues, value]);
    } else {
      setSelectedValues(selectedValues.filter((v) => v !== value));
    }
  };

  const handleSubmit = () => {
    console.log("Selected values:", selectedValues);
    alert(`Selected values: ${selectedValues.join(", ")}`);
    if (onSubmit) {
      onSubmit(selectedValues);
    }
  };

  return (
    <div
      className="w-92 h-82 bg-white rounded-md p-[15px] flex flex-col font-montserrat"
      style={{
        boxShadow:
          "0px 8px 15px 0px rgba(20, 20, 20, 0.12), 0px 0px 4px 0px rgba(20, 20, 20, 0.10)",
      }}
    >
      <div className="shrink-0 mb-4">
        <SelectOption
          label="All pages"
          checked={isAllSelected}
          onChange={handleToggleAll}
          showBorder={true}
        />
      </div>

      <SelectList
        options={options}
        selectedValues={selectedValues}
        onToggleOption={handleToggleOption}
      />

      <Button onClick={handleSubmit}>Done</Button>
    </div>
  );
};

export default Select;
