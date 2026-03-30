import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import { motion } from 'framer-motion';
import cowIcon from '@/assets/icons/cow.png';
import scarecrowIcon from '@/assets/icons/scarecrow-happy.png';

type Role = 'child' | 'parent';
type Step = 'pin' | 'role' | 'child-email';

interface RoleSelectPageProps {
  initialStep?: Step;
  onPinComplete?: (pin: string) => void | Promise<void>;
  onChildRoleSelect?: () => void | Promise<void>;
  onChildSetupComplete?: (parentEmail: string) => void | Promise<void>;
  onParentSetupStart?: () => void | Promise<void>;
}

const roleCards: Array<{
  role: Role;
  title: string;
  description: string;
  image: string;
  accentClassName: string;
}> = [
  {
    role: 'child',
    title: '아이로 시작하기',
    description: '부모님 이메일을 연결하고 용돈과 미션을 함께 관리해요.',
    image: cowIcon,
    accentClassName: 'from-[#fff0b8] to-[#f3d56a]',
  },
  {
    role: 'parent',
    title: '부모로 시작하기',
    description: '인증 후 자녀를 등록하고 자동이체와 이용 내역을 관리해요.',
    image: scarecrowIcon,
    accentClassName: 'from-[#f7e1a8] to-[#c99a4d]',
  },
];

const keypadNumbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'delete'];

const shellClass =
  'relative h-dvh overflow-hidden bg-[linear-gradient(180deg,_#FFF8DD_0%,_#F7EFC7_45%,_#F4E6D5_100%)] text-[var(--yd-text)]';
const glowClass =
  'pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(255,224,119,0.96),_transparent_72%)]';
const pageMainClass =
  'relative mx-auto flex h-dvh w-full max-w-[520px] flex-col px-5 pb-5 pt-6 sm:px-8 sm:pt-8';
const cardClass =
  'rounded-[28px] border border-[var(--yd-border)] bg-[rgba(255,250,242,0.82)] p-5 shadow-[0_22px_42px_rgba(121,90,32,0.12)] backdrop-blur';

const StepIntro = ({
  badge,
  title,
  description,
  image,
  imageAlt,
  iconClassName,
}: {
  badge: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  iconClassName: string;
}) => (
  <div className="flex items-center gap-3">
    <div
      className={`flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[20px] p-2.5 sm:h-[72px] sm:w-[72px] sm:rounded-[24px] sm:p-3 ${iconClassName}`}
    >
      <img src={image} alt={imageAlt} className="h-10 w-10 object-contain sm:h-12 sm:w-12" />
    </div>
    <div>
      <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--yd-accent)]">
        {badge}
      </p>
      <h1 className="mt-1 text-[1.15rem] font-black text-[var(--yd-text)] sm:text-[1.4rem]">{title}</h1>
      <p className="mt-1.5 text-[12px] leading-5 text-[var(--yd-text-soft)] sm:mt-2 sm:text-[13px] sm:leading-6">{description}</p>
    </div>
  </div>
);

const RoleSelectPage = ({
  initialStep = 'pin',
  onPinComplete,
  onChildRoleSelect,
  onChildSetupComplete,
  onParentSetupStart,
}: RoleSelectPageProps) => {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [step, setStep] = useState<Step>(initialStep);
  const [parentEmail, setParentEmail] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [childEmailError, setChildEmailError] = useState('');
  const codeLength = 4;

  useEffect(() => {
    setStep(initialStep);
    setChildEmailError('');
  }, [initialStep]);

  const handleCodeInput = (
    value: string,
    code: string,
    setCode: Dispatch<SetStateAction<string>>
  ) => {
    if (isSubmitting) {
      return;
    }

    if (value === 'delete') {
      setCode((prev) => prev.slice(0, -1));
      return;
    }

    if (!value || code.length >= codeLength) {
      return;
    }

    setCode((prev) => `${prev}${value}`);
  };

  const runStepAction = async (action?: () => void | Promise<void>) => {
    if (!action || isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      await action();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChildSetupComplete = async () => {
    if (!parentEmail) {
      return;
    }

    setChildEmailError('');

    try {
      await runStepAction(() => onChildSetupComplete?.(parentEmail));
    } catch {
      setChildEmailError('부모를 찾을 수 없습니다');
    }
  };

  const renderCodeDots = (code: string) => (
    <div className="mt-4 flex items-center justify-center gap-2.5">
      {Array.from({ length: codeLength }).map((_, index) => {
        const value = code[index];
        const isFilled = Boolean(value);

        return (
          <div
            key={index}
            className={`flex h-12 w-11 items-center justify-center rounded-[16px] border text-lg font-black transition sm:h-14 sm:w-12 sm:text-xl ${
              isFilled
                ? 'border-[#c79b3d] bg-[#fff7d9] text-[var(--yd-text)]'
                : 'border-[var(--yd-border)] bg-[rgba(255,250,240,0.86)] text-[#c9bda6]'
            }`}
          >
            {value || '•'}
          </div>
        );
      })}
    </div>
  );

  const renderKeypad = (
    code: string,
    setCode: Dispatch<SetStateAction<string>>,
    onNext: () => void
  ) => (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
      className="mt-4 rounded-[28px] border border-[var(--yd-border)] bg-[rgba(255,250,242,0.8)] p-3 shadow-[0_18px_36px_rgba(121,90,32,0.12)] backdrop-blur"
    >
      <div className="grid grid-cols-3 gap-2.5">
        {keypadNumbers.map((key, index) => {
          if (key === '') {
            return <div key={`empty-${index}`} aria-hidden="true" className="h-14 sm:h-16" />;
          }

          const isDelete = key === 'delete';

          return (
            <button
              key={`${key}-${index}`}
              type="button"
              onClick={() => handleCodeInput(key, code, setCode)}
              className={`h-14 rounded-[20px] text-base font-black transition sm:h-16 sm:rounded-[24px] sm:text-lg ${
                isDelete
                  ? 'bg-[#efe1bf] text-[#7c6644] hover:bg-[#e7d5aa]'
                  : 'bg-[rgba(255,250,240,0.96)] text-[var(--yd-text)] shadow-[inset_0_-4px_0_rgba(193,150,54,0.08)] hover:-translate-y-0.5 hover:bg-white'
              }`}
            >
              {isDelete ? '삭제' : key}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={code.length !== codeLength || isSubmitting}
        onClick={onNext}
        className={`mt-3.5 w-full rounded-[24px] px-5 py-3.5 text-[13px] font-black transition-all sm:mt-4 sm:rounded-[26px] sm:py-4 ${
          code.length === codeLength && !isSubmitting
            ? 'bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] text-[var(--yd-text)] shadow-[0_16px_28px_rgba(197,151,44,0.24)] hover:-translate-y-0.5'
            : 'cursor-not-allowed bg-[#e6dcc1] text-[#8d836d]'
        }`}
      >
        {isSubmitting ? '처리 중...' : '다음'}
      </button>
    </motion.section>
  );

  if (step === 'pin') {
    return (
      <div className={shellClass}>
        <div className={glowClass} />
        <main className={pageMainClass}>
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className={cardClass}
          >
            <StepIntro
              badge="Guest Setup"
              title="먼저 인증번호를 설정해 주세요"
              description="역할을 고르기 전에 사용할 4자리 인증번호를 입력해 주세요."
              image={scarecrowIcon}
              imageAlt="인증번호 설정"
              iconClassName="bg-[linear-gradient(180deg,_#f7e1a8_0%,_#c99a4d_100%)]"
            />
            {renderCodeDots(pinCode)}
          </motion.section>

          {renderKeypad(pinCode, setPinCode, () => runStepAction(() => onPinComplete?.(pinCode)))}
        </main>
      </div>
    );
  }

  if (step === 'child-email') {
    return (
      <div className={shellClass}>
        <div className={glowClass} />
        <main className={pageMainClass}>
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className={cardClass}
          >
            <StepIntro
              badge="Child Setup"
              title="부모님 이메일을 입력해 주세요"
              description="부모님 계정이 꼭 필요해요. 입력한 이메일로 연결 요청을 보내고, 아이 계정으로 바로 시작할 수 있어요."
              image={cowIcon}
              imageAlt="아이 설정"
              iconClassName="bg-[linear-gradient(180deg,_#fff0b8_0%,_#f3d56a_100%)]"
            />

            <label className="mt-5 block">
              <span className="mb-2 block text-[13px] font-bold text-[var(--yd-text)]">
                부모님 이메일
              </span>
              <input
                type="email"
                value={parentEmail}
                disabled={isSubmitting}
                onChange={(event) => {
                  setParentEmail(event.target.value);
                  if (childEmailError) {
                    setChildEmailError('');
                  }
                }}
                placeholder="parent@example.com"
                className="w-full rounded-[20px] border border-[var(--yd-border)] bg-[rgba(255,250,240,0.9)] px-4 py-3.5 text-[13px] text-[var(--yd-text)] outline-none transition focus:border-[#d1a538] focus:ring-4 focus:ring-[#f4e2a2] sm:rounded-[24px] sm:py-4"
              />
            </label>

            {childEmailError ? (
              <p className="mt-2 text-sm font-semibold text-[#d64545]">{childEmailError}</p>
            ) : null}

            <button
              type="button"
              disabled={!parentEmail || isSubmitting}
              onClick={handleChildSetupComplete}
              className={`mt-5 w-full rounded-[24px] px-5 py-3.5 text-[13px] font-black transition-all sm:rounded-[26px] sm:py-4 ${
                parentEmail && !isSubmitting
                  ? 'bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] text-[var(--yd-text)] shadow-[0_16px_28px_rgba(197,151,44,0.24)]'
                  : 'cursor-not-allowed bg-[#e6dcc1] text-[#8d836d]'
              }`}
            >
              {isSubmitting ? '처리 중...' : '시작하기'}
            </button>
          </motion.section>
        </main>
      </div>
    );
  }

  return (
    <div className={shellClass}>
      <div className={glowClass} />
      <div className="pointer-events-none absolute -left-12 top-24 h-40 w-40 rounded-full bg-[#f4d98c]/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-12 top-40 h-48 w-48 rounded-full bg-[#e4c27a]/35 blur-3xl" />
      <main className={pageMainClass}>
        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-center"
        >
          <h1 className="text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)] sm:text-[2.1rem]">
            어떤 역할로 시작할까요?
          </h1>
          <p className="mt-2 text-[12px] leading-5 text-[var(--yd-text-soft)] sm:mt-3 sm:text-[15px] sm:leading-6">
            방금 설정한 인증번호를 바탕으로, 아이인지 부모인지 역할을 선택해 주세요.
          </p>
        </motion.header>

        <section className="mt-6 grid gap-3">
          {roleCards.map((card, index) => {
            const isSelected = selectedRole === card.role;

            return (
              <motion.button
                key={card.role}
                type="button"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 * index, ease: 'easeOut' }}
                onClick={() => {
                  if (!isSubmitting) {
                    setSelectedRole(card.role);
                  }
                }}
                className={`relative overflow-hidden rounded-[24px] border bg-[rgba(255,250,242,0.86)] p-4 text-left shadow-[0_18px_34px_rgba(121,90,32,0.10)] transition-all duration-200 sm:rounded-[30px] sm:p-5 ${
                  isSelected
                    ? 'border-[#d4ac45] ring-4 ring-[#f2df9f]'
                    : 'border-[var(--yd-border)] hover:-translate-y-0.5'
                }`}
              >
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${card.accentClassName}`} />
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] bg-gradient-to-br sm:h-20 sm:w-20 sm:rounded-[24px] ${card.accentClassName}`}
                  >
                    <img src={card.image} alt={card.title} className="h-11 w-11 object-contain sm:h-14 sm:w-14" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <h2 className="text-[1.1rem] font-black text-[var(--yd-text)] sm:text-[1.35rem]">
                        {card.title}
                      </h2>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full border text-xs font-bold transition sm:h-7 sm:w-7 sm:text-sm ${
                          isSelected
                            ? 'border-[#c89d37] bg-[#c89d37] text-white'
                            : 'border-[var(--yd-border)] bg-[rgba(255,250,240,0.9)] text-[#bba87f]'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected ? '✓' : ''}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12px] leading-5 text-[var(--yd-text-soft)] sm:mt-2 sm:text-[13px] sm:leading-6">
                      {card.description}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </section>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="mt-auto pt-5"
        >
          <button
            type="button"
            onClick={() =>
              runStepAction(async () => {
                if (!selectedRole) return;

                if (selectedRole === 'child') {
                  setParentEmail('');
                  await onChildRoleSelect?.();
                  return;
                }

                await onParentSetupStart?.();
              })
            }
            disabled={!selectedRole || isSubmitting}
            className={`w-full rounded-[24px] px-5 py-3.5 text-[13px] font-black transition-all sm:rounded-[26px] sm:py-4 ${
              selectedRole && !isSubmitting
                ? 'bg-[linear-gradient(180deg,#ffe46d_0%,#f0cf4c_100%)] text-[var(--yd-text)] shadow-[0_16px_28px_rgba(197,151,44,0.24)] hover:-translate-y-0.5'
                : 'cursor-not-allowed bg-[#e6dcc1] text-[#8d836d]'
            }`}
          >
            {isSubmitting ? '처리 중...' : '다음'}
          </button>
        </motion.div>
      </main>
    </div>
  );
};

export default RoleSelectPage;
