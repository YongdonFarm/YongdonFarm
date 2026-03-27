import cowIcon from '@/assets/icons/cow.png';
import signImage from '@/assets/sign-image.png';
import { depositOffers, savingOffers, type ProductOffer } from '@/constants/bankProducts';

export interface BankProductTermsData {
  title: string;
  content: string;
}

export interface BankProductDetailSection {
  title: string;
  description: string | string[];
}

export interface BankProductDetail extends ProductOffer {
  category: 'deposit' | 'saving';
  headline: string;
  productTitle: string;
  heroImageUrl: string;
  highlightRate: string;
  highlightPeriod: string;
  highlightAmount: string;
  termsTitle: string;
  initialAmountLabel: string;
  initialAmountPlaceholder: string;
  availableBalanceText: string;
  confirmationMessage: string;
  detailSections: BankProductDetailSection[];
  termsData: BankProductTermsData;
  signatureImageUrl: string;
}

const createDepositDetail = (offer: ProductOffer): BankProductDetail => ({
  ...offer,
  category: 'deposit',
  headline: '개인의 필요시기, 목적자금에 맞춰 가입해봐요!',
  productTitle: offer.name,
  heroImageUrl: cowIcon,
  highlightRate: offer.rateText.replace(/^\(12개월\)\s*/, '연 '),
  highlightPeriod: '1개월',
  highlightAmount: '10만원 이상 통합한도 3억원 이하',
  termsTitle: '적립식예금약관',
  initialAmountLabel: `${offer.name} 초기 금액`,
  initialAmountPlaceholder: '10000',
  availableBalanceText: '출금 가능 금액 1,240,000원',
  confirmationMessage: `"농부님! 이번에 ${offer.name}을 가입하시겠나요?"`,
  detailSections: [
    {
      title: '상품 특징',
      description:
        'D-day 시점(만기시점)의 목표 달성 및 최초고객 여부에 따른 우대금리 제공하고 1인당 1계좌 가입 가능',
    },
    {
      title: '가입 금액',
      description: '최소 1만원 이상 월 20만원 이내 (천원 단위)',
    },
    {
      title: '가입 기간',
      description: '1개월',
    },
    {
      title: '가입 대상',
      description: '농부의 평판 000점 이상',
    },
    {
      title: '상품 내용',
      description:
        '일상 생활의 Event (생일, 결혼기념일, 입학, 졸업, 출산, 이사 등)에 맞춰 D-day(필요시기) 및 목표금액을 고객이 직접 설정하는 셀프-가이드 상품',
    },
    {
      title: '이자 지급 방법',
      description: '만기일시지급식: 만기(후) 또는 중도해지 요청 시 이자 지급',
    },
    {
      title: '혜택 및 부가서비스',
      description: ['신용점수 10점 상승'],
    },
  ],
  termsData: {
    title: '약관 상세',
    content: `청소년 금융 성장 플랫폼 예금 약관(예시)

본 약관은 플랫폼을 통해 가입하는 예금성 상품의 이용 조건과 절차를 정하기 위한 내용입니다.
상품 이용 전 아래 내용을 충분히 확인해 주세요.

제1조 (목적)
본 약관은 회사가 제공하는 예금 상품 서비스의 이용 조건, 절차, 권리 및 의무를 규정합니다.

제2조 (가입 대상)
이용자는 회사가 정한 청소년 회원 기준을 충족해야 하며, 본인 명의 계정으로만 가입할 수 있습니다.

제3조 (가입 금액 및 기간)
1. 최초 가입 금액은 상품별 최소 가입 금액 이상이어야 합니다.
2. 상품 기간은 선택한 상품의 안내에 따릅니다.
3. 회사는 상품 정책에 따라 납입 한도를 조정할 수 있습니다.

제4조 (이자 및 우대금리)
1. 기본금리는 상품 설명서에 기재된 기준을 따릅니다.
2. 우대금리는 만기 유지, 목표 달성 여부 등 회사 정책에 따라 적용됩니다.
3. 우대 조건 충족 여부는 만기 시점에 최종 확인됩니다.

제5조 (중도해지)
이용자가 만기 전 해지를 요청하는 경우 회사가 정한 기준에 따라 이율이 달라질 수 있습니다.

제6조 (개인정보 및 약관 변경)
회사는 관련 법령에 따라 개인정보를 처리하며, 약관 변경 시 사전 고지합니다.`,
  },
  signatureImageUrl: signImage,
});

const createSavingDetail = (offer: ProductOffer): BankProductDetail => ({
  ...offer,
  category: 'saving',
  headline: '차곡차곡 목표를 모아서 원하는 순간을 준비해요!',
  productTitle: offer.name,
  heroImageUrl: cowIcon,
  highlightRate: offer.rateText,
  highlightPeriod: offer.periodText.replace(/^가입 기간[:\s]*/, ''),
  highlightAmount: '월 1만원 이상 20만원 이하 자유적립',
  termsTitle: '자유적립적금약관',
  initialAmountLabel: `${offer.name} 첫 납입 금액`,
  initialAmountPlaceholder: '10000',
  availableBalanceText: '출금 가능 금액 1,240,000원',
  confirmationMessage: `"농부님! 이번에 ${offer.name}을 가입하시겠나요?"`,
  detailSections: [
    {
      title: '상품 특징',
      description: '매월 자유롭게 납입하면서 목표를 모으는 생활밀착형 적금 상품',
    },
    {
      title: '가입 금액',
      description: '최소 1만원 이상 월 20만원 이하 자유 납입',
    },
    {
      title: '가입 기간',
      description: offer.periodText.replace(/^가입 기간[:\s]*/, ''),
    },
    {
      title: '가입 대상',
      description: '농부의 평판 000점 이상',
    },
    {
      title: '상품 내용',
      description: '매주 혹은 매달 원하는 날에 금액을 넣어 스스로 계획을 만드는 자기주도형 적금 상품',
    },
    {
      title: '이자 지급 방법',
      description: '만기일시지급식: 만기(후) 또는 중도해지 요청 시 이자 지급',
    },
    {
      title: '혜택 및 부가서비스',
      description: ['신용점수 10점 상승', '목표 달성 배지 지급'],
    },
  ],
  termsData: {
    title: '약관 상세',
    content: `청소년 금융 성장 플랫폼 적금 약관(예시)

본 약관은 플랫폼을 통해 가입하는 적금 상품의 기본 조건을 규정합니다.

제1조 (목적)
회사는 이용자가 정해진 기간 동안 저축 습관을 형성할 수 있도록 적금 서비스를 제공합니다.

제2조 (가입 및 납입)
1. 이용자는 회사가 정한 절차에 따라 적금 상품에 가입합니다.
2. 적립 금액은 상품별 최소 금액 이상이어야 합니다.
3. 납입 방식은 자유적립 또는 정액적립으로 상품 설명에 따릅니다.

제3조 (만기 및 해지)
1. 이용자가 만기까지 유지하면 기본금리와 우대금리가 적용될 수 있습니다.
2. 중도해지 시 약정과 다른 이율이 적용될 수 있습니다.

제4조 (서비스 이용 제한)
회사는 비정상 거래가 의심되는 경우 일시적으로 서비스 이용을 제한할 수 있습니다.

제5조 (개인정보 처리 및 약관 변경)
회사는 관련 법령을 준수하며, 약관 변경 시 서비스 내에서 사전 안내합니다.`,
  },
  signatureImageUrl: signImage,
});

const bankProductDetails = [...depositOffers.map(createDepositDetail), ...savingOffers.map(createSavingDetail)];

export const getBankProductById = (id: string) => bankProductDetails.find((product) => product.id === id);

const getTermsAgreementStorageKey = (productId: string) => `bank-product-terms-agreed:${productId}`;

export const getBankProductTermsAgreed = (productId: string) => {
  if (typeof window === 'undefined') return false;
  return window.sessionStorage.getItem(getTermsAgreementStorageKey(productId)) === 'true';
};

export const setBankProductTermsAgreed = (productId: string, agreed: boolean) => {
  if (typeof window === 'undefined') return;

  if (agreed) {
    window.sessionStorage.setItem(getTermsAgreementStorageKey(productId), 'true');
    return;
  }

  window.sessionStorage.removeItem(getTermsAgreementStorageKey(productId));
};
