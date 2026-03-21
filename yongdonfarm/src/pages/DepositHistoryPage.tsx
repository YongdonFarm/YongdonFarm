import AccountHistoryPageBase, {
  type AccountHistoryRecord,
} from '@/components/common/AccountHistoryPageBase';

interface DepositHistoryPageProps {
  onBack?: () => void;
}

const parentAccountHistory: AccountHistoryRecord[] = [
  { id: '1', title: '역삼대로점(메가MGC)', amount: -3600, balance: 1000000, date: new Date('2026-03-12') },
  { id: '2', title: '용돈 자동이체', amount: 50000, balance: 1003600, date: new Date('2026-03-05') },
  { id: '3', title: '역삼대로점(메가MGC)', amount: -4200, balance: 953600, date: new Date('2026-02-27') },
  { id: '4', title: '편의점 간식', amount: -2800, balance: 957800, date: new Date('2026-02-18') },
  { id: '5', title: '용돈 자동이체', amount: 50000, balance: 960600, date: new Date('2026-02-01') },
  { id: '6', title: '문구점', amount: -6500, balance: 910600, date: new Date('2025-12-28') },
];

const DepositHistoryPage = ({ onBack }: DepositHistoryPageProps) => {
  return (
    <AccountHistoryPageBase
      title="용돈 입금내역 조회"
      records={parentAccountHistory}
      onBack={onBack}
    />
  );
};

export default DepositHistoryPage;
