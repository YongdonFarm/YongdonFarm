import grain1Image from '@/assets/icons/grain1.png';
import grain2Image from '@/assets/icons/grain2.png';
import grain3Image from '@/assets/icons/grain3.png';
import grain4Image from '@/assets/icons/grain4.png';
import grain5Image from '@/assets/icons/grain5.png';

interface ParentQuestFieldStatusProps {
  score: number;
}

const grainStages = [
  {
    image: grain1Image,
    title: '씨앗을 심는 단계예요',
    description: '작은 습관이 쌓이며 우리 아이의 일과 밭이 조금씩 자라고 있어요.',
  },
  {
    image: grain2Image,
    title: '새싹이 올라오고 있어요',
    description: '꾸준히 해낸 기록이 모이면서 좋은 생활 리듬이 만들어지고 있어요.',
  },
  {
    image: grain3Image,
    title: '줄기가 단단해지는 중이에요',
    description: '일과를 해내는 힘이 생기고, 스스로 해보려는 태도도 함께 자라고 있어요.',
  },
  {
    image: grain4Image,
    title: '이삭이 무르익고 있어요',
    description: '반복된 실천이 습관으로 자리 잡으면서 믿음직한 모습이 보이고 있어요.',
  },
  {
    image: grain5Image,
    title: '황금 들판이 완성됐어요',
    description: '성실함과 책임감이 가득 쌓여 누구에게나 자랑할 만한 성장 단계예요.',
  },
];

const getGrainStage = (score: number) => {
  if (score < 1) return grainStages[0];
  if (score < 2) return grainStages[1];
  if (score < 3) return grainStages[2];
  if (score < 4) return grainStages[3];
  return grainStages[4];
};

const ParentQuestFieldStatus = ({ score }: ParentQuestFieldStatusProps) => {
  const clampedScore = Math.max(0, Math.min(score, 5));
  const grainStage = getGrainStage(clampedScore);

  return (
    <section className="overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#fff6d8_0%,#ffefb5_100%)] shadow-[0_16px_32px_rgba(220,179,71,0.18)]">
      <div className="px-5 py-5">
        <p className="text-[1rem] font-black text-[var(--yd-text)]">우리 아이 성장 밭</p>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-[1.95rem] font-black tracking-[-0.05em] text-[#f2ae27]">
              {clampedScore}점 / 5점
            </p>
            <p className="mt-2 text-[0.95rem] font-black text-[var(--yd-text)]">{grainStage.title}</p>
            <p className="mt-1 text-[0.8rem] font-semibold leading-5 text-[rgba(63,44,28,0.58)]">
              {grainStage.description}
            </p>
          </div>

          <div className="relative shrink-0">
            <div className="absolute inset-2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.92)_0%,rgba(255,246,204,0.86)_62%,rgba(245,205,86,0.2)_100%)] blur-[2px]" />
            <div className="relative flex h-[136px] w-[136px] items-center justify-center rounded-full border-[6px] border-[rgba(255,255,255,0.72)] bg-[radial-gradient(circle_at_30%_30%,#fffdf5_0%,#fff4c4_52%,#f5cd56_100%)] shadow-[0_18px_34px_rgba(209,165,42,0.22)]">
              <img
                src={grainStage.image}
                alt={grainStage.title}
                className="h-[98px] w-[74px] object-contain drop-shadow-[0_10px_12px_rgba(126,94,22,0.18)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParentQuestFieldStatus;
