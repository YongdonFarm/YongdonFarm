interface DateRangeDisplayProps {
  startDate: string;
  endDate: string;
}

const DateRangeDisplay = ({ startDate, endDate }: DateRangeDisplayProps) => {
  return (
    <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
      <div className="rounded-[14px] border border-[#D8D3C7] bg-white px-4 py-3 text-center text-sm font-semibold text-[#5D564B]">
        {startDate}
      </div>
      <span className="text-sm font-bold text-[#91897B]">~</span>
      <div className="rounded-[14px] border border-[#D8D3C7] bg-white px-4 py-3 text-center text-sm font-semibold text-[#5D564B]">
        {endDate}
      </div>
    </div>
  );
};

export default DateRangeDisplay;
