import signImage from '@/assets/sign-image.png';

export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
}

export interface GranaryTermsData {
  terms: string;
  startDate: string;
  signImageUrl: string;
}

const mockTermsByProductId: Record<string, GranaryTermsData> = {
  'deposit-1': {
    terms: `청소년 금융 상품 플랫폼 예금 약관

본 약관은 플랫폼을 통해 제공되는 예금 상품 이용과 관련하여 회사와 이용자 간의 권리, 의무 및 책임사항을 규정합니다.

제1조 (목적)
이 약관은 회사가 제공하는 예금 서비스의 이용 조건, 가입 절차, 해지 기준 및 유의사항을 정함을 목적으로 합니다.

제2조 (가입 대상)
1. 본 서비스는 보호자 동의가 확인된 미성년 회원이 이용할 수 있습니다.
2. 회사는 상품별 가입 조건에 따라 서비스 이용을 제한할 수 있습니다.

제3조 (예금 가입 및 운영)
1. 이용자는 서비스 화면에서 예금 상품에 가입할 수 있습니다.
2. 예치 금액 및 적용 금리는 상품 안내 화면에 따릅니다.
3. 거래 내역은 회사 정책 및 관계 법령에 따라 기록됩니다.

제4조 (해지 및 제한)
1. 중도 해지 시 상품 조건에 따라 혜택이 제한될 수 있습니다.
2. 부정 사용이 확인되면 회사는 서비스 이용을 제한할 수 있습니다.

제5조 (약관 변경)
회사는 관련 법령 또는 서비스 정책 변경 시 약관을 개정할 수 있으며, 변경 사항은 서비스 내 공지 후 적용됩니다.`,
    startDate: '2026.02.28',
    signImageUrl: signImage,
  },
  'saving-1': {
    terms: `청소년 금융 상품 플랫폼 적금 약관

본 약관은 플랫폼을 통해 제공되는 적금 상품 이용과 관련하여 회사와 이용자 간의 권리, 의무 및 책임사항을 규정합니다.

제1조 (목적)
이 약관은 회사가 제공하는 적금 서비스의 이용 조건, 납입 기준, 만기 처리 및 기타 필요한 사항을 정함을 목적으로 합니다.

제2조 (이용 방법)
1. 이용자는 회사가 정한 절차에 따라 적금 상품에 가입합니다.
2. 납입 금액과 납입 주기는 상품별 안내를 따릅니다.
3. 자동이체 또는 수동 납입 여부는 상품 조건에 따라 달라질 수 있습니다.

제3조 (납입 및 만기)
1. 약정일에 납입이 이루어지지 않을 경우 일부 혜택이 제한될 수 있습니다.
2. 만기 시 원금과 이자는 회사 기준에 따라 지급됩니다.

제4조 (유의사항)
1. 타인의 정보를 도용하거나 부정한 방법으로 서비스를 이용할 수 없습니다.
2. 시스템 점검, 천재지변 등 불가항력 사유로 일부 서비스가 제한될 수 있습니다.

제5조 (약관 변경)
회사는 관련 법령 및 서비스 정책에 따라 약관을 변경할 수 있으며, 변경 내용은 사전 공지합니다.`,
    startDate: '2026.02.28',
    signImageUrl: signImage,
  },
};

const defaultTermsData: GranaryTermsData = {
  terms: `청소년 금융 상품 플랫폼 공통 약관

본 약관은 플랫폼 내 금융 상품 이용에 관한 기본적인 사항을 규정합니다.

제1조 (목적)
이 약관은 회사가 제공하는 금융 상품 서비스 이용과 관련된 절차와 기준을 정합니다.

제2조 (이용자 의무)
1. 이용자는 정확한 정보를 제공해야 합니다.
2. 타인의 정보를 도용하거나 부정한 방법으로 서비스를 이용할 수 없습니다.

제3조 (약관 변경)
회사는 관련 법령과 서비스 정책에 따라 필요한 범위에서 약관을 변경할 수 있습니다.`,
  startDate: '2026.02.28',
  signImageUrl: signImage,
};

export const getGranaryTerms = async (productId: string): Promise<ApiResponse<GranaryTermsData>> => {
  const data = mockTermsByProductId[productId] ?? defaultTermsData;

  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({
        statusCode: 200,
        message: 'OK',
        data,
      });
    }, 150);
  });
};
