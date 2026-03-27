interface ParentQuestFieldStatusProps {
  score: number;
}

const totalFields = 10;

const ParentQuestFieldStatus = ({ score }: ParentQuestFieldStatusProps) => {
  return (
    <section className="overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#fff6d8_0%,#ffefb5_100%)] px-5 py-5 shadow-[0_16px_32px_rgba(220,179,71,0.18)]">
      <p className="text-[1rem] font-black text-[var(--yd-text)]">우리 자녀의 벼 상태</p>

      <div className="mt-3 flex items-end gap-4">
        <p className="shrink-0 text-[2rem] font-black tracking-[-0.05em] text-[#f2ae27]">
          {score}점
        </p>

        <div className="flex min-w-0 flex-1 items-end justify-between gap-1">
          {Array.from({ length: totalFields }).map((_, index) => {
            const filled = index < score;

            return (
              <div key={index} className="flex flex-1 justify-center">
                <div className="relative h-14 w-4 rounded-full bg-[#efc55a]">
                  <div className="absolute -top-2 left-1/2 h-4 w-1 -translate-x-1/2 rounded-full bg-[#efc55a]" />
                  <div className="absolute bottom-7 left-1/2 h-5 w-px -translate-x-1/2 bg-[#efc55a]" />
                  <div
                    className={`absolute left-1/2 top-0 h-3 w-3 -translate-x-[120%] rounded-full border-2 ${
                      filled ? 'border-[#efc55a] bg-[#fff1a5]' : 'border-[#efc55a] bg-transparent'
                    }`}
                  />
                  <div
                    className={`absolute right-1/2 top-0 h-3 w-3 translate-x-[120%] rounded-full border-2 ${
                      filled ? 'border-[#efc55a] bg-[#fff1a5]' : 'border-[#efc55a] bg-transparent'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ParentQuestFieldStatus;
