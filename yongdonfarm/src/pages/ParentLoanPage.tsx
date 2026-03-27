import { useEffect, useMemo, useState } from 'react';
import CategoryChip from '@/components/bank-products/CategoryChip';
import BottomTabBar from '@/components/common/BottomTabBar';
import LoanRateSettingModal from '@/components/common/LoanRateSettingModal';
import TopBar from '@/components/common/TopBar';
import { createParentHomeTabs } from '@/constants/navigation';
import {
  approveParentChildLoan,
  getParentChildLoanRate,
  getParentChildLoans,
  updateParentChildLoanRate,
  type ParentChildLoansData,
  type ParentChildLoanRateData,
} from '@/api/parent';

interface ParentLoanPageProps {
  childId: number;
  onBack?: () => void;
  onHomeClick?: () => void;
  onLoanClick?: (userLoanId: number, loan: ParentChildLoansData['userLoan'][number]) => void;
  onQuestClick?: () => void;
  onStoreClick?: () => void;
}

type LoanCategory = 'loan' | 'wait';

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

const formatDate = (value: string) => {
  if (!value) {
    return '-';
  }

  if (value.length === 8 && /^\d{8}$/.test(value)) {
    return `${value.slice(0, 4)}.${value.slice(4, 6)}.${value.slice(6, 8)}`;
  }

  const normalizedValue = value.includes(' ') ? value.replace(' ', 'T') : value;
  const parsedDate = new Date(normalizedValue);

  if (Number.isNaN(parsedDate.getTime())) {
    return '-';
  }

  const year = parsedDate.getFullYear();
  const month = `${parsedDate.getMonth() + 1}`.padStart(2, '0');
  const day = `${parsedDate.getDate()}`.padStart(2, '0');

  return `${year}.${month}.${day}`;
};

const normalizeRateInput = (value: string) => value.replace(/[^0-9]/g, '').slice(0, 2);

const ParentLoanPage = ({
  childId,
  onBack,
  onHomeClick,
  onLoanClick,
  onQuestClick,
  onStoreClick,
}: ParentLoanPageProps) => {
  const [selectedCategory, setSelectedCategory] = useState<LoanCategory>('loan');
  const [loanRateData, setLoanRateData] = useState<ParentChildLoanRateData | null>(null);
  const [loanData, setLoanData] = useState<ParentChildLoansData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [approvingLoanId, setApprovingLoanId] = useState<number | null>(null);
  const [isRateModalOpen, setIsRateModalOpen] = useState(false);
  const [rateInput, setRateInput] = useState('');
  const [isRateSubmitting, setIsRateSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const fetchLoanPageData = async () => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const [loanRateResponse, loanListResponse] = await Promise.all([
        getParentChildLoanRate(childId),
        getParentChildLoans(childId),
      ]);

      setLoanRateData(loanRateResponse.data);
      setLoanData(loanListResponse.data);
    } catch {
      setErrorMessage('대출 정보를 불러오지 못했어요. 잠시 후 다시 확인해 주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchLoanPageData();
  }, [childId]);

  const handleApprove = async (userLoanId: number) => {
    if (approvingLoanId !== null) {
      return;
    }

    setApprovingLoanId(userLoanId);
    setErrorMessage('');

    try {
      await approveParentChildLoan(childId, userLoanId);
      await fetchLoanPageData();
      setSelectedCategory('wait');
    } catch {
      setErrorMessage('대출 요청을 승인하지 못했어요. 잠시 후 다시 확인해 주세요.');
    } finally {
      setApprovingLoanId(null);
    }
  };

  const handleOpenRateModal = () => {
    const currentRate = loanRateData?.loanRate ?? loanData?.loanRate ?? 0;
    setRateInput(String(currentRate));
    setIsRateModalOpen(true);
  };

  const handleRateSubmit = async () => {
    const parsedRate = Number(rateInput);

    if (!Number.isFinite(parsedRate)) {
      return;
    }

    setIsRateSubmitting(true);
    setErrorMessage('');

    try {
      await updateParentChildLoanRate(childId, parsedRate);
      setIsRateModalOpen(false);
      await fetchLoanPageData();
    } catch {
      setErrorMessage('대출 금리를 저장하지 못했어요. 잠시 후 다시 확인해 주세요.');
    } finally {
      setIsRateSubmitting(false);
    }
  };

  const tabItems = useMemo(
    () =>
      createParentHomeTabs({
        activeKey: 'loan',
        onTabClick: (key) => {
          if (key === 'home') {
            onHomeClick?.();
          }

          if (key === 'store') {
            onStoreClick?.();
          }

          if (key === 'quest') {
            onQuestClick?.();
          }
        },
      }),
    [onHomeClick, onQuestClick, onStoreClick]
  );

  const activeLoans = selectedCategory === 'loan' ? loanData?.userLoan ?? [] : [];
  const waitingLoans = selectedCategory === 'wait' ? loanData?.waitLoan ?? [] : [];
  const currentLoanRate = loanRateData?.loanRate ?? loanData?.loanRate ?? 0;

  return (
    <div className="min-h-screen bg-transparent pb-28">
      <TopBar
        title="자녀 대출 관리"
        subtitle="대출 금리와 승인 현황을 한눈에 관리해 보세요."
        leftSlot={
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로 가기"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[1.5rem] font-bold text-[var(--yd-text)]"
          >
            {'<'}
          </button>
        }
      />

      <main className="mx-auto mt-8 max-w-[520px] space-y-6 px-5">
        <section className="rounded-[30px] border border-[#dfbf69] bg-[linear-gradient(180deg,#f8e28b_0%,#f1d465_100%)] px-6 py-6 shadow-[0_18px_32px_rgba(170,130,39,0.18)]">
          <div className="flex items-start justify-between gap-4">
            <p className="text-[1.1rem] font-black text-[var(--yd-text)]">현재 대출 금리</p>
            <p className="text-[1.55rem] font-black text-[var(--yd-text)]">
              {isLoading ? '불러오는 중' : `연 ${currentLoanRate}%`}
            </p>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={handleOpenRateModal}
              className="rounded-[18px] border border-[rgba(63,44,28,0.14)] bg-[rgba(255,252,244,0.92)] px-6 py-3 text-sm font-black text-[var(--yd-text)] shadow-[0_10px_18px_rgba(121,93,36,0.08)]"
            >
              금리 설정
            </button>
          </div>
        </section>

        <div className="flex gap-2">
          <CategoryChip active={selectedCategory === 'loan'} label="진행 중" onClick={() => setSelectedCategory('loan')} />
          <CategoryChip active={selectedCategory === 'wait'} label="승인 대기" onClick={() => setSelectedCategory('wait')} />
        </div>

        {errorMessage ? (
          <div className="rounded-[24px] border border-[rgba(214,69,69,0.18)] bg-[rgba(255,242,242,0.92)] px-5 py-4 text-sm font-semibold text-[#c24343]">
            {errorMessage}
          </div>
        ) : null}

        {selectedCategory === 'loan' ? (
          <section className="space-y-4">
            <h2 className="px-1 text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
              진행 중인 대출
            </h2>

            {activeLoans.length === 0 && !isLoading ? (
              <div className="rounded-[24px] border border-[rgba(63,44,28,0.12)] bg-white px-5 py-6 text-sm font-semibold text-[var(--yd-text-soft)] shadow-[0_10px_20px_rgba(121,90,32,0.05)]">
                진행 중인 대출이 아직 없어요.
              </div>
            ) : null}

            {activeLoans.map((loan) => (
              <article
                key={loan.userLoanId}
                role="button"
                tabIndex={0}
                onClick={() => onLoanClick?.(loan.userLoanId, loan)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onLoanClick?.(loan.userLoanId, loan);
                  }
                }}
                className="cursor-pointer rounded-[24px] border border-[rgba(63,44,28,0.18)] bg-white/90 px-5 py-5 shadow-none transition hover:-translate-y-0.5"
              >
                <h3 className="text-[1.1rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
                  {loan.loanName}
                </h3>

                <div className="mt-4 flex items-end justify-between gap-4">
                  <div className="space-y-1.5 text-[0.9rem] font-black text-[var(--yd-text)]">
                    <p>대출 시작일 {formatDate(loan.joinedAt)}</p>
                  </div>

                  <div className="text-right text-[0.9rem] font-black text-[var(--yd-text)]">
                    <p>적용 금리 연 {loan.loanRate}%</p>
                    <p>
                      남은 금액 {formatCurrency(loan.remainingAmount)} / 원금 {formatCurrency(loan.principalAmount)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <section className="space-y-4">
            <h2 className="px-1 text-[1.55rem] font-black tracking-[-0.04em] text-[var(--yd-text)]">
              승인 대기 대출
            </h2>

            {waitingLoans.length === 0 && !isLoading ? (
              <div className="rounded-[24px] border border-[rgba(63,44,28,0.12)] bg-white px-5 py-6 text-sm font-semibold text-[var(--yd-text-soft)] shadow-[0_10px_20px_rgba(121,90,32,0.05)]">
                승인 대기 중인 대출이 아직 없어요.
              </div>
            ) : null}

            {waitingLoans.map((loan) => (
              <article
                key={loan.userLoanId}
                className="rounded-[24px] border border-[rgba(63,44,28,0.18)] bg-white/90 px-5 py-5 shadow-none"
              >
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h3 className="text-[1.1rem] font-black tracking-[-0.03em] text-[var(--yd-text)]">
                      {loan.loanName}
                    </h3>
                    <p className="mt-4 text-[0.9rem] font-black text-[var(--yd-text)]">
                      요청 금액 {formatCurrency(loan.principalAmount)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleApprove(loan.userLoanId)}
                    disabled={approvingLoanId === loan.userLoanId}
                    className={[
                      'rounded-[18px] px-6 py-3 text-sm font-black shadow-[0_10px_18px_rgba(121,93,36,0.08)]',
                      approvingLoanId === loan.userLoanId
                        ? 'cursor-not-allowed bg-[#eadf9d] text-[#8e7d45]'
                        : 'border border-[rgba(63,44,28,0.14)] bg-[rgba(255,252,244,0.92)] text-[var(--yd-text)]',
                    ].join(' ')}
                  >
                    {approvingLoanId === loan.userLoanId ? '승인 중' : '승인'}
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      <LoanRateSettingModal
        open={isRateModalOpen}
        loanRate={rateInput}
        isSubmitting={isRateSubmitting}
        onLoanRateChange={(value) => setRateInput(normalizeRateInput(value))}
        onClose={() => setIsRateModalOpen(false)}
        onSubmit={() => void handleRateSubmit()}
      />

      <BottomTabBar items={tabItems} />
    </div>
  );
};

export default ParentLoanPage;
