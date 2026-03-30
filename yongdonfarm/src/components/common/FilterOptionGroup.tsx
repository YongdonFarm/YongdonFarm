interface FilterOption<T extends string> {
  value: T;
  label: string;
}

interface FilterOptionGroupProps<T extends string> {
  label: string;
  options: Array<FilterOption<T>>;
  value: T;
  onChange: (value: T) => void;
}

const FilterOptionGroup = <T extends string>({
  label,
  options,
  value,
  onChange,
}: FilterOptionGroupProps<T>) => {
  return (
    <section>
      <h2 className="text-xl font-black text-[#1F1A14]">{label}</h2>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {options.map((option) => {
          const isSelected = option.value === value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={`rounded-[14px] border px-4 py-3 text-sm font-bold transition ${
                isSelected
                  ? 'border-[#F0D24A] bg-[#FFF2A8] text-[#2B241B]'
                  : 'border-[#D8D3C7] bg-white text-[#7B7468] hover:border-[#C8C0B1] hover:text-[#2B241B]'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default FilterOptionGroup;
