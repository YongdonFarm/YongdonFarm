import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ApiError } from '@/api/client.ts';
import {
  createChildAiChatEventSource,
  getChildHome,
  type ChildAiChatStreamPayload,
  type ChildHomeData,
} from '@/api/child.ts';
import type { ApiErrorResponse } from '@/api/types.ts';
import scarecrowNormalHomeIcon from '@/assets/icons/scarecrow-normal-home.png';
import BottomTabBar from '@/components/common/BottomTabBar.tsx';
import TopBar from '@/components/common/TopBar.tsx';
import CreditCard from '@/components/home/CreditCard.tsx';
import MessageCard from '@/components/home/MessageCard.tsx';
import SummaryAmountCard from '@/components/home/SummaryAmountCard.tsx';
import { createChildHomeTabs } from '@/constants/navigation.ts';

interface ChildHomePageProps {
  onProductPageClick?: () => void;
  onStoreClick?: () => void;
  onQuestClick?: () => void;
  onAccountHistoryClick?: (payload: { childName: string; balance: number }) => void;
  onTransferClick?: () => void;
  onRepaymentClick?: () => void;
  onCreditClick?: () => void;
}

const formatCurrency = (value: number) => `${value.toLocaleString('ko-KR')}원`;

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

  return '준비 완료';
};

const getAiChatDisplayMessage = (data: ChildHomeData) => {
  if (data.aiChatStatus === 'CONNECTING') {
    return 'AI 풍이가 오늘의 금융 메시지를 준비하고 있어요.';
  }

  if (data.aiChatStatus === 'GENERATING') {
    return data.aiChat || 'AI 풍이가 오늘의 한마디를 정리하고 있어요.';
  }

  if (data.aiChatStatus === 'ERROR') {
    return data.aiChat || 'AI 풍이 메시지를 불러오지 못했어요. 잠시 후 다시 확인해 주세요.';
  }

  return data.aiChat || '오늘의 AI 풍이 메시지가 아직 준비되지 않았어요.';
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
          if (key === 'product') onProductPageClick?.();
          if (key === 'quest') onQuestClick?.();
          if (key === 'store') onStoreClick?.();
        },
      }),
    [onProductPageClick, onQuestClick, onStoreClick]
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(241,212,101,0.26)_0%,rgba(255,248,220,0.58)_18%,rgba(255,253,250,0.98)_34%,#ffffff_58%),linear-gradient(180deg,#fffdf7_0%,#ffffff_100%)] pb-28">
      <TopBar
        title={`${data.nickname}님`}
        subtitle="오늘의 용돈과 저축 흐름을 가볍게 확인해 보세요."
      />

      <main className="mx-auto mt-6 max-w-[500px] space-y-4 px-4">
        <div className="space-y-4">
          <SummaryAmountCard
            title="입출금 통장"
            subtitle={`SSAFY ${data.accountNumber}`}
            amount={formatCurrency(data.demandDepositAmount)}
            actions={[
              {
                label: '계좌 내역 보기',
                onClick: () =>
                  onAccountHistoryClick?.({
                    childName: data.nickname,
                    balance: data.demandDepositAmount,
                  }),
              },
              { label: '이체하기', onClick: onTransferClick },
            ]}
          />

          <SummaryAmountCard
            title="대출"
            amount={formatCurrency(data.loanAmount)}
            actions={[{ label: '상환하기', onClick: onRepaymentClick }]}
          />
        </div>

        <div className="scale-[0.98] origin-top">
          <CreditCard title="나의 평판 점수" score={data.creditScore} onClick={onCreditClick} />
        </div>

        <div className="scale-[0.98] origin-top">
          <MessageCard
            title="오늘의 AI 풍이"
            speakerLabel="오늘의 AI 풍이"
            message={getAiChatDisplayMessage(data)}
            statusLabel={getAiChatStatusLabel(data.aiChatStatus)}
            isLoading={data.aiChatStatus === 'CONNECTING' || data.aiChatStatus === 'GENERATING'}
            icon={<img src={scarecrowNormalHomeIcon} alt="AI 풍이 허수아비" className="h-16 w-16 object-contain" />}
          />
        </div>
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
  const chunkQueueRef = useRef('');
  const flushIntervalRef = useRef<number | null>(null);
  const completedPayloadRef = useRef<ChildAiChatStreamPayload | null>(null);

  const stopChunkFlush = () => {
    if (flushIntervalRef.current !== null) {
      window.clearInterval(flushIntervalRef.current);
      flushIntervalRef.current = null;
    }
  };

  const finishStreamingMessage = () => {
    const completedPayload = completedPayloadRef.current;

    if (!completedPayload) {
      return;
    }

    setData((currentData) =>
      currentData
        ? {
            ...currentData,
            aiChat: completedPayload.fullContent ?? currentData.aiChat,
            aiChatGeneratedAt: completedPayload.generatedAt ?? currentData.aiChatGeneratedAt,
            aiChatStatus: 'READY',
            shouldConnectSse: false,
          }
        : currentData
    );

    completedPayloadRef.current = null;
  };

  const startChunkFlush = () => {
    if (flushIntervalRef.current !== null) {
      return;
    }

    flushIntervalRef.current = window.setInterval(() => {
      const nextCharacter = Array.from(chunkQueueRef.current)[0];

      if (nextCharacter) {
        chunkQueueRef.current = chunkQueueRef.current.slice(nextCharacter.length);

        setData((currentData) =>
          currentData
            ? {
                ...currentData,
                aiChat: `${currentData.aiChat}${nextCharacter}`,
              }
            : currentData
        );

        return;
      }

      stopChunkFlush();
      finishStreamingMessage();
    }, 30);
  };

  useEffect(() => {
    return () => {
      stopChunkFlush();
    };
  }, []);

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

        setErrorMessage('홈 정보를 불러오지 못했어요. 잠시 후 다시 확인해 주세요.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchChildHome();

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

      chunkQueueRef.current = '';
      completedPayloadRef.current = null;
      stopChunkFlush();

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
      chunkQueueRef.current = '';
      completedPayloadRef.current = null;
      stopChunkFlush();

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

      if (!payload?.content) {
        return;
      }

      chunkQueueRef.current += payload.content;
      startChunkFlush();
    });

    eventSource.addEventListener('completed', (event) => {
      const payload = parseSsePayload((event as MessageEvent<string>).data);

      completedPayloadRef.current = payload;

      if (!chunkQueueRef.current) {
        finishStreamingMessage();
      }

      closeStream();
    });

    eventSource.addEventListener('error', (event) => {
      const payload = parseSsePayload((event as MessageEvent<string>).data);

      chunkQueueRef.current = '';
      completedPayloadRef.current = null;
      stopChunkFlush();

      setData((currentData) =>
        currentData
          ? {
              ...currentData,
              aiChatStatus: 'ERROR',
              shouldConnectSse: false,
              aiChat: currentData.aiChat || payload?.message || 'AI 풍이 메시지를 만드는 중 문제가 생겼어요.',
            }
          : currentData
      );

      closeStream();
    });

    eventSource.onerror = () => {
      chunkQueueRef.current = '';
      completedPayloadRef.current = null;
      stopChunkFlush();

      setData((currentData) =>
        currentData
          ? {
              ...currentData,
              aiChatStatus: 'ERROR',
              shouldConnectSse: false,
              aiChat: currentData.aiChat || 'AI 풍이 메시지를 불러오지 못했어요. 잠시 후 다시 확인해 주세요.',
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
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(241,212,101,0.26)_0%,rgba(255,248,220,0.58)_18%,rgba(255,253,250,0.98)_34%,#ffffff_58%),linear-gradient(180deg,#fffdf7_0%,#ffffff_100%)] px-5 pb-28 pt-8">
        <TopBar title="홈" subtitle="페이지를 불러오고 있어요." />
      </div>
    );
  }

  if (!data || errorMessage) {
    return (
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(241,212,101,0.26)_0%,rgba(255,248,220,0.58)_18%,rgba(255,253,250,0.98)_34%,#ffffff_58%),linear-gradient(180deg,#fffdf7_0%,#ffffff_100%)] px-5 pb-28 pt-8">
        <TopBar title="홈" subtitle="홈 정보를 불러오지 못했어요." />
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
