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
