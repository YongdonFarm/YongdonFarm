import { useMemo, useState } from 'react';
import DateRangeDisplay from '@/components/common/DateRangeDisplay';
import FilterDropdownPanel from '@/components/common/FilterDropdownPanel';
import FilterOptionGroup from '@/components/common/FilterOptionGroup';
import PageHeader from '@/components/common/PageHeader';
import TransactionHistoryItem from '@/components/common/TransactionHistoryItem';
import filterDropdownIcon from '@/assets/icons/filter-dropdown.svg';

type PeriodPreset = '1m' | '3m' | '6m' | '12m';
type DateAnchor = 'start' | 'end';
type TransactionType = 'all' | 'deposit' | 'withdraw';
type SortOrder = 'latest' | 'oldest';

interface DepositHistoryPageProps {
  onBack?: () => void;
}

interface HistoryRecord {
  id: string;
  title: string;
  amount: number;
  balance: number;
  date: Date;
}

const periodOptions: Array<{ value: PeriodPreset; label: string; months: number }> = [
  { value: '1m', label: '1개월', months: 1 },
  { value: '3m', label: '3개월', months: 3 },
  { value: '6m', label: '6개월', months: 6 },
  { value: '12m', label: '12개월', months: 12 },
];

const typeOptions = [
  { value: 'all', label: '전체' },
  { value: 'deposit', label: '입금' },
  { value: 'withdraw', label: '출금' },
] as const;

const sortOptions = [
  { value: 'latest', label: '최신순' },
  { value: 'oldest', label: '과거순' },
] as const;

const mockHistory: HistoryRecord[] = [
  { id: '1', title: '역삼대로점(메가MGC)', amount: -3600, balance: 1000000, date: new Date('2026-03-12') },
  { id: '2', title: '용돈 자동이체', amount: 50000, balance: 1003600, date: new Date('2026-03-05') },
  { id: '3', title: '역삼대로점(메가MGC)', amount: -4200, balance: 953600, date: new Date('2026-02-27') },
  { id: '4', title: '편의점 간식', amount: -2800, balance: 957800, date: new Date('2026-02-18') },
  { id: '5', title: '용돈 자동이체', amount: 50000, balance: 960600, date: new Date('2026-02-01') },
  { id: '6', title: '문구점', amount: -6500, balance: 910600, date: new Date('2025-12-28') },
];

const pad = (value: number) => value.toString().padStart(2, '0');

const formatDate = (date: Date) => `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())}`;

const toDateInputValue = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const fromDateInputValue = (value: string) => {
  const [year, month, day] = value.split('-').map(Number);

  if (!year || !month || !day) {
    return null;
  }

  return new Date(year, month - 1, day);
};

const shiftMonths = (date: Date, months: number) => {
  const next = new Date(date);
  next.setMonth(next.getMonth() + months);
  return next;
};

const clampDate = (date: Date, minDate: Date, maxDate: Date) => {
  if (date < minDate) {
    return minDate;
  }

  if (date > maxDate) {
    return maxDate;
  }

  return date;
};

const DepositHistoryPage = ({ onBack }: DepositHistoryPageProps) => {
  const [period, setPeriod] = useState<PeriodPreset>('1m');
  const [transactionType, setTransactionType] = useState<TransactionType>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('latest');

  const today = useMemo(() => new Date(), []);
  const earliestDate = useMemo(() => new Date('2025-01-01'), []);

  const [endDate, setEndDate] = useState<Date>(today);
  const [startDate, setStartDate] = useState<Date>(() => shiftMonths(today, -1));
  const [anchor, setAnchor] = useState<DateAnchor>('end');

  const updateRangeByPeriod = (nextPeriod: PeriodPreset, anchorType: DateAnchor, anchorDate: Date) => {
    const months = periodOptions.find((option) => option.value === nextPeriod)?.months ?? 1;

    if (anchorType === 'start') {
      const nextStartDate = clampDate(anchorDate, earliestDate, today);
      const nextEndDate = clampDate(shiftMonths(nextStartDate, months), nextStartDate, today);
      setStartDate(nextStartDate);
      setEndDate(nextEndDate);
      return;
    }

    const nextEndDate = clampDate(anchorDate, earliestDate, today);
    const nextStartDate = clampDate(shiftMonths(nextEndDate, -months), earliestDate, nextEndDate);
    setStartDate(nextStartDate);
    setEndDate(nextEndDate);
  };

  const handlePeriodChange = (value: PeriodPreset) => {
    setPeriod(value);
    updateRangeByPeriod(value, anchor, anchor === 'start' ? startDate : endDate);
  };

  const handleStartDateChange = (value: string) => {
    const nextStartDate = fromDateInputValue(value);

    if (!nextStartDate) {
      return;
    }

    setAnchor('start');
    updateRangeByPeriod(period, 'start', nextStartDate);
  };

  const handleEndDateChange = (value: string) => {
    const nextEndDate = fromDateInputValue(value);

    if (!nextEndDate) {
      return;
    }

    setAnchor('end');
    updateRangeByPeriod(period, 'end', nextEndDate);
  };

  const filteredHistory = useMemo(() => {
    return mockHistory
      .filter((record) => record.date >= startDate && record.date <= endDate)
      .filter((record) => {
        if (transactionType === 'all') return true;
        if (transactionType === 'deposit') return record.amount > 0;
        return record.amount < 0;
      })
      .sort((a, b) =>
        sortOrder === 'latest'
          ? b.date.getTime() - a.date.getTime()
          : a.date.getTime() - b.date.getTime()
      );
  }, [endDate, sortOrder, startDate, transactionType]);

  const summaryText = `${
    periodOptions.find((option) => option.value === period)?.label ?? '1개월'
  } · ${formatDate(startDate)} ~ ${formatDate(endDate)} · ${
    typeOptions.find((option) => option.value === transactionType)?.label ?? '전체'
  } · ${sortOptions.find((option) => option.value === sortOrder)?.label ?? '최신순'}`;

  return (
    <div className="min-h-screen bg-transparent pb-8">
      <PageHeader
        title="용돈 입금내역 조회"
        leftSlot={
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로 가기"
            className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
          >
            <span className="text-3xl leading-none text-[var(--yd-text)]">{'‹'}</span>
          </button>
        }
      />

      <main className="mx-auto mt-4 max-w-[520px] px-5">
        <FilterDropdownPanel summary={summaryText} iconSrc={filterDropdownIcon}>
          <section>
            <h2 className="text-[1.1rem] font-black text-[var(--yd-text)]">조회 기간</h2>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {periodOptions.map((option) => {
                const isSelected = option.value === period;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handlePeriodChange(option.value)}
                    className={`rounded-[14px] border px-3 py-3 text-xs font-bold transition ${
                      isSelected
                        ? 'border-[#e0bd52] bg-[#fff1a4] text-[var(--yd-text)]'
                        : 'border-[var(--yd-border)] bg-[var(--yd-surface-strong)] text-[var(--yd-text-soft)] hover:text-[var(--yd-text)]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
            <DateRangeDisplay
              startDate={formatDate(startDate)}
              endDate={formatDate(endDate)}
              startDateValue={toDateInputValue(startDate)}
              endDateValue={toDateInputValue(endDate)}
              minStartDateValue={toDateInputValue(earliestDate)}
              maxStartDateValue={toDateInputValue(today)}
              minEndDateValue={toDateInputValue(earliestDate)}
              maxEndDateValue={toDateInputValue(today)}
              onStartDateChange={handleStartDateChange}
              onEndDateChange={handleEndDateChange}
            />
          </section>

          <FilterOptionGroup
            label="거래 구분"
            options={[...typeOptions]}
            value={transactionType}
            onChange={setTransactionType}
          />

          <FilterOptionGroup
            label="정렬순"
            options={[...sortOptions]}
            value={sortOrder}
            onChange={setSortOrder}
          />
        </FilterDropdownPanel>

        <section className="mt-6 rounded-[32px] border border-[var(--yd-border)] bg-[var(--yd-surface)] px-6 py-5 shadow-[var(--yd-shadow)]">
          <p className="text-sm font-bold text-[var(--yd-text-soft)]">
            {formatDate(startDate)} ~ {formatDate(endDate)}
          </p>

          <div className="mt-3">
            {filteredHistory.length > 0 ? (
              filteredHistory.map((record) => (
                <TransactionHistoryItem
                  key={record.id}
                  dateRange={`${formatDate(startDate)} ~ ${formatDate(endDate)}`}
                  title={record.title}
                  amount={record.amount}
                  balance={record.balance}
                />
              ))
            ) : (
              <p className="py-8 text-center text-sm font-semibold text-[var(--yd-text-soft)]">
                조건에 맞는 거래내역이 없어요.
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default DepositHistoryPage;
