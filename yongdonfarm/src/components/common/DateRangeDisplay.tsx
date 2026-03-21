import { useRef } from 'react';

interface DateRangeDisplayProps {
  startDate: string;
  endDate: string;
  startDateValue?: string;
  endDateValue?: string;
  minStartDateValue?: string;
  maxStartDateValue?: string;
  minEndDateValue?: string;
  maxEndDateValue?: string;
  onStartDateChange?: (value: string) => void;
  onEndDateChange?: (value: string) => void;
}

const DateRangeDisplay = ({
  startDate,
  endDate,
  startDateValue,
  endDateValue,
  minStartDateValue,
  maxStartDateValue,
  minEndDateValue,
  maxEndDateValue,
  onStartDateChange,
  onEndDateChange,
}: DateRangeDisplayProps) => {
  const startInputRef = useRef<HTMLInputElement>(null);
  const endInputRef = useRef<HTMLInputElement>(null);
  const isStartEditable = Boolean(onStartDateChange);
  const isEndEditable = Boolean(onEndDateChange);

  const openPicker = (input: HTMLInputElement | null) => {
    if (!input) {
      return;
    }

    input.showPicker?.();
    input.focus();
    input.click();
  };

  return (
    <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
      <div className="relative">
        <button
          type="button"
          onClick={() => openPicker(startInputRef.current)}
          disabled={!isStartEditable}
          className={`w-full rounded-[14px] border px-4 py-3 text-center text-sm font-semibold ${
            isStartEditable
              ? 'cursor-pointer border-[#E0BD52] bg-[#FFF8D8] text-[#4B3D28]'
              : 'border-[#D8D3C7] bg-white text-[#5D564B]'
          }`}
        >
          {startDate}
        </button>
        {isStartEditable ? (
          <input
            ref={startInputRef}
            type="date"
            aria-label="조회 시작 날짜"
            value={startDateValue}
            min={minStartDateValue}
            max={maxStartDateValue}
            onChange={(event) => onStartDateChange?.(event.target.value)}
            className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
            tabIndex={-1}
          />
        ) : null}
      </div>

      <span className="text-sm font-bold text-[#91897B]">~</span>

      <div className="relative">
        <button
          type="button"
          onClick={() => openPicker(endInputRef.current)}
          disabled={!isEndEditable}
          className={`w-full rounded-[14px] border px-4 py-3 text-center text-sm font-semibold ${
            isEndEditable
              ? 'cursor-pointer border-[#E0BD52] bg-[#FFF8D8] text-[#4B3D28]'
              : 'border-[#D8D3C7] bg-white text-[#5D564B]'
          }`}
        >
          {endDate}
        </button>
        {isEndEditable ? (
          <input
            ref={endInputRef}
            type="date"
            aria-label="조회 종료 날짜"
            value={endDateValue}
            min={minEndDateValue}
            max={maxEndDateValue}
            onChange={(event) => onEndDateChange?.(event.target.value)}
            className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
            tabIndex={-1}
          />
        ) : null}
      </div>
    </div>
  );
};

export default DateRangeDisplay;
