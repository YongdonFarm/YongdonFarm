import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomTabBar from '@/components/common/BottomTabBar';
import TopBar from '@/components/common/TopBar';
import CreditCard from '@/components/home/CreditCard';
import MessageCard from '@/components/home/MessageCard';
import SummaryAmountCard from '@/components/home/SummaryAmountCard';
import scarecrowNormalIcon from '@/assets/icons/scarecrow-normal.png';
import {
  createChildAiChatEventSource,
  getChildHome,
  type ChildAiChatStreamPayload,
  type ChildHomeData,
} from '@/api/child';
import { ApiError } from '@/api/client';
import type { ApiErrorResponse } from '@/api/types';
import { createChildHomeTabs } from '@/constants/navigation';

interface ChildHomePageProps {
  onProductPageClick?: () => void;
  onStoreClick?: () => void;
  onQuestClick?: () => void;
  onAccountHistoryClick?: () => void;
  onTransferClick?: () => void;
  onRepaymentClick?: () => void;
  onCreditClick?: () => void;
}

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

const formatGeneratedAtLabel = (value: string) => {
  if (!value) {
    return '';
  }

  const parsedDate = new Date(value);

  if (Number.isNaN(parsedDate.getTime())) {
    return '';
  }

  return `생성 시각 ${parsedDate.toLocaleString('ko-KR', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })}`;
};

const parseSsePayload = (rawData: string): ChildAiChatStreamPayload | null => {
  try {
    return JSON.parse(rawData) as ChildAiChatStreamPayload;
  } catch {
    return null;
  }
};

const getAiChatStatusLabel = (status: string) => {
  if (status === 'CONNECTING') {
    return '연결 중';
  }

  if (status === 'GENERATING') {
    return '생성 중';
  }

  if (status === 'ERROR') {
    return '오류';
  }

  return '완료';
};

const getAiChatDisplayMessage = (data: ChildHomeData) => {
  if (data.aiChatStatus === 'CONNECTING') {
    return 'AI 코치에게 오늘의 소비를 확인하고 있어요.';
  }

  if (data.aiChatStatus === 'GENERATING') {
    return data.aiChat || 'AI 코치가 오늘의 금융 요약을 작성하고 있어요...';
  }

  if (data.aiChatStatus === 'ERROR') {
    return data.aiChat || 'AI 코치 메시지를 불러오지 못했어요. 잠시 후 다시 확인해 주세요.';
  }

  return data.aiChat || '오늘의 AI 코치 메시지가 아직 준비되지 않았어요.';
};

const ChildHomeContent = ({
  data,
  onAccountHistoryClick,
  onTransferClick,
  onRepaymentClick,
  onProductPageClick,
  onStoreClick,
  onQuestClick,
  onCreditClick,
}: ChildHomePageProps & { data: ChildHomeData }) => {
  const tabItems = useMemo(
    () =>
      createChildHomeTabs({
        activeKey: 'home',
        onTabClick: (key) => {
          if (key === 'allowance') onProductPageClick?.();
          if (key === 'quest') onQuestClick?.();
          if (key === 'store') onStoreClick?.();
        },
      }),
    [onProductPageClick, onQuestClick, onStoreClick]
  );

  return (
    <div className="min-h-screen bg-transparent pb-28">
      <TopBar
        title={`${data.nickname}님`}
        subtitle="오늘도 차근차근 쌓아가는 금융 습관을 함께 살펴봐요."
      />

      <main className="mt-8 space-y-6 px-5">
        <SummaryAmountCard
          title="입출금 통장"
          subtitle={`SSAFY ${data.accountNumber}`}
          amount={formatCurrency(data.demandDepositAmount)}
          actions={[
            { label: '거래 내역 보기', onClick: onAccountHistoryClick },
            { label: '송금하기', onClick: onTransferClick },
          ]}
        />

        <SummaryAmountCard
          title="대출 잔액"
          amount={formatCurrency(data.loanAmount)}
          actions={[{ label: '상환하기', onClick: onRepaymentClick }]}
        />

        <CreditCard title="나의 신용 점수" score={data.creditScore} onClick={onCreditClick} />

        <MessageCard
          title="오늘의 AI 코치"
          message={getAiChatDisplayMessage(data)}
          statusLabel={getAiChatStatusLabel(data.aiChatStatus)}
          generatedAtLabel={
            data.aiChatStatus === 'READY' ? formatGeneratedAtLabel(data.aiChatGeneratedAt) : ''
          }
          isLoading={data.aiChatStatus === 'CONNECTING' || data.aiChatStatus === 'GENERATING'}
          icon={
            <div className="rounded-[28px] bg-[#efe5b8] p-3">
              <img src={scarecrowNormalIcon} alt="허수아비 캐릭터" className="h-16 w-16 object-contain" />
            </div>
          }
        />
      </main>

      <BottomTabBar items={tabItems} />
    </div>
  );
};

const ChildHomePage = ({
  onAccountHistoryClick,
  onTransferClick,
  onRepaymentClick,
  onProductPageClick,
  onStoreClick,
  onQuestClick,
  onCreditClick,
}: ChildHomePageProps) => {
  const navigate = useNavigate();
  const [data, setData] = useState<ChildHomeData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchChildHome = async () => {
      try {
        setIsLoading(true);
        setErrorMessage('');

        const response = await getChildHome();

        if (!isMounted) {
          return;
        }

        setData(response.data);
      } catch (error) {
        if (!isMounted) {
          return;
        }

        if (error instanceof ApiError) {
          try {
            const errorResponse = (await error.response.json()) as ApiErrorResponse;

            if (errorResponse.errorCode === 1008) {
              navigate('/role/child-email');
              return;
            }
          } catch {
            // Ignore JSON parse errors and fall back to the default error message.
          }
        }

        setErrorMessage('홈 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchChildHome();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  useEffect(() => {
    if (!data?.shouldConnectSse) {
      return;
    }

    const eventSource = createChildAiChatEventSource();
    let isClosed = false;

    const closeStream = () => {
      if (!isClosed) {
        isClosed = true;
        eventSource.close();
      }
    };

    eventSource.addEventListener('connected', () => {
      setData((currentData) =>
        currentData
          ? {
              ...currentData,
              aiChatStatus: 'CONNECTING',
            }
          : currentData
      );
    });

    eventSource.addEventListener('cached', (event) => {
      const payload = parseSsePayload((event as MessageEvent<string>).data);

      setData((currentData) =>
        currentData && payload
          ? {
              ...currentData,
              aiChat: payload.fullContent ?? currentData.aiChat,
              aiChatGeneratedAt: payload.generatedAt ?? currentData.aiChatGeneratedAt,
              aiChatStatus: 'READY',
              shouldConnectSse: false,
            }
          : currentData
      );

      closeStream();
    });

    eventSource.addEventListener('started', () => {
      setData((currentData) =>
        currentData
          ? {
              ...currentData,
              aiChat: '',
              aiChatStatus: 'GENERATING',
            }
          : currentData
      );
    });

    eventSource.addEventListener('chunk', (event) => {
      const payload = parseSsePayload((event as MessageEvent<string>).data);

      setData((currentData) =>
        currentData && payload?.content
          ? {
              ...currentData,
              aiChat: `${currentData.aiChat}${payload.content}`,
            }
          : currentData
      );
    });

    eventSource.addEventListener('completed', (event) => {
      const payload = parseSsePayload((event as MessageEvent<string>).data);

      setData((currentData) =>
        currentData && payload
          ? {
              ...currentData,
              aiChat: payload.fullContent ?? currentData.aiChat,
              aiChatGeneratedAt: payload.generatedAt ?? currentData.aiChatGeneratedAt,
              aiChatStatus: 'READY',
              shouldConnectSse: false,
            }
          : currentData
      );

      closeStream();
    });

    eventSource.addEventListener('error', (event) => {
      const payload = parseSsePayload((event as MessageEvent<string>).data);

      setData((currentData) =>
        currentData
          ? {
              ...currentData,
              aiChatStatus: 'ERROR',
              shouldConnectSse: false,
              aiChat:
                currentData.aiChat || payload?.message || 'AI 코치 메시지를 만드는 중 문제가 발생했어요.',
            }
          : currentData
      );

      closeStream();
    });

    eventSource.onerror = () => {
      setData((currentData) =>
        currentData
          ? {
              ...currentData,
              aiChatStatus: 'ERROR',
              shouldConnectSse: false,
              aiChat: currentData.aiChat || 'AI 코치 메시지를 불러오지 못했어요. 잠시 후 다시 확인해 주세요.',
            }
          : currentData
      );
      closeStream();
    };

    return () => {
      closeStream();
    };
  }, [data?.shouldConnectSse]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-transparent px-5 pb-28 pt-8">
        <TopBar title="홈" subtitle="아이의 금융 정보를 불러오고 있어요." />
      </div>
    );
  }

  if (!data || errorMessage) {
    return (
      <div className="min-h-screen bg-transparent px-5 pb-28 pt-8">
        <TopBar title="홈" subtitle="홈 화면을 준비하지 못했어요." />
        <main className="mt-8 px-1">
          <div className="rounded-[28px] border border-[var(--yd-border)] bg-[rgba(255,250,242,0.82)] p-6 text-center shadow-[0_18px_36px_rgba(121,90,32,0.10)]">
            <p className="text-sm font-semibold text-[var(--yd-text-soft)]">
              {errorMessage || '홈 정보를 불러오지 못했어요.'}
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <ChildHomeContent
      data={data}
      onAccountHistoryClick={onAccountHistoryClick}
      onTransferClick={onTransferClick}
      onRepaymentClick={onRepaymentClick}
      onProductPageClick={onProductPageClick}
      onStoreClick={onStoreClick}
      onQuestClick={onQuestClick}
      onCreditClick={onCreditClick}
    />
  );
};

export default ChildHomePage;
