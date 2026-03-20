interface ScoreRingProps {
  score: number;
}

const ScoreRing = ({ score }: ScoreRingProps) => {
  return (
    <div className="flex h-32 w-32 items-center justify-center rounded-full border-[14px] border-[#F59B4C] bg-white text-2xl font-extrabold text-slate-900">
      {score}
    </div>
  );
};

export default ScoreRing;