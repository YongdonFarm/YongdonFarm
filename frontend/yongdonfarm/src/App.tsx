import { useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import AllowanceSettingPage from '@/pages/AllowanceSettingPage.tsx';
import ChildAccountHistoryPage from '@/pages/ChildAccountHistoryPage.tsx';
import ChildBankProductDetailPage from '@/pages/ChildBankProductDetailPage.tsx';
import ChildBankProductTermsPage from '@/pages/ChildBankProductTermsPage.tsx';
import ChildCreditPage from '@/pages/ChildCreditPage.tsx';
import ChildBankProductsPage from '@/pages/ChildBankProductsPage.tsx';
import ChildGranaryPage from '@/pages/ChildGranaryPage.tsx';
import ChildGranaryProductHistoryPage from '@/pages/ChildGranaryProductHistoryPage.tsx';
import ChildGranaryTermsPage from '@/pages/ChildGranaryTermsPage.tsx';
import ChildHomePage from '@/pages/ChildHomePage.tsx';
import ChildQuestPage from '@/pages/ChildQuestPage.tsx';
import ChildRepaymentPage from '@/pages/ChildRepaymentPage.tsx';
import ChildSelectPage from '@/pages/ChildSelectPage.tsx';
import ChildTransferAuthPage from '@/pages/ChildTransferAuthPage.tsx';
import ChildTransferPage from '@/pages/ChildTransferPage.tsx';
import DepositHistoryPage from '@/pages/DepositHistoryPage.tsx';
import LandingPage from '@/pages/LandingPage.tsx';
import ParentHomePage from '@/pages/ParentHomePage.tsx';
import ParentCreditPage from '@/pages/ParentCreditPage.tsx';
import ParentLoanPage from '@/pages/ParentLoanPage.tsx';
import ParentLoanHistoryPage from '@/pages/ParentLoanHistoryPage.tsx';
import ParentQuestPage from '@/pages/ParentQuestPage.tsx';
import ParentQuestTemplatePage from '@/pages/ParentQuestTemplatePage.tsx';
import ParentStorePage from '@/pages/ParentStorePage.tsx';
import RoleSelectPage from '@/pages/RoleSelectPage.tsx';
import {
  getKakaoAuthorizationUrl,
  submitParentEmail,
  submitUserPin,
  submitUserRole,
  type AppRole,
} from '@/api/auth.ts';

const DEFAULT_CHILD_NAME = '용돈이';

const PARENT_CHILD_ID_STORAGE_KEY = 'parentSelectedChildId';
const PARENT_CHILD_NAME_STORAGE_KEY = 'parentSelectedChildName';

const getStoredParentChildId = () => {
  if (typeof window === 'undefined') return null;

  const rawValue = window.localStorage.getItem(PARENT_CHILD_ID_STORAGE_KEY);
  if (!rawValue) return null;

  const parsedValue = Number(rawValue);
  return Number.isFinite(parsedValue) ? parsedValue : null;
};

const getStoredParentChildName = () => {
  if (typeof window === 'undefined') return DEFAULT_CHILD_NAME;

  return window.localStorage.getItem(PARENT_CHILD_NAME_STORAGE_KEY) ?? DEFAULT_CHILD_NAME;
};

const getDefaultPathByRole = (role: AppRole) => {
  if (role === null) return '/';
  if (role === 'ROLE_GUEST') return '/setup/pin';
  if (role === 'ROLE_CHILD') return '/child/home';
  return '/parent/select-child';
};

const getRoleFromPathname = (pathname: string): AppRole => {
  if (
    pathname === '/setup/pin' ||
    pathname === '/role' ||
    pathname === '/role/child-email'
  ) {
    return 'ROLE_GUEST';
  }

  if (pathname.startsWith('/child')) {
    return 'ROLE_CHILD';
  }

  if (pathname.startsWith('/parent')) {
    return 'ROLE_PARENT';
  }

  return null;
};

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [authRole, setAuthRole] = useState<AppRole>(() => getRoleFromPathname(window.location.pathname));
  const [selectedChildName, setSelectedChildName] = useState<string>(() => getStoredParentChildName());
  const [selectedParentChildId, setSelectedParentChildId] = useState<number | null>(() =>
    getStoredParentChildId()
  );
  const pathnameRole = getRoleFromPathname(location.pathname);
  const effectiveRole = pathnameRole ?? authRole;

  const clearSelectedParentChild = () => {
    setSelectedParentChildId(null);
    setSelectedChildName(DEFAULT_CHILD_NAME);
    window.localStorage.removeItem(PARENT_CHILD_ID_STORAGE_KEY);
    window.localStorage.removeItem(PARENT_CHILD_NAME_STORAGE_KEY);
  };

  useEffect(() => {
    const pathnameRole = getRoleFromPathname(location.pathname);

    if (pathnameRole !== authRole) {
      setAuthRole(pathnameRole);
    }
  }, [authRole, location.pathname]);

  useEffect(() => {
    if (selectedParentChildId === null) {
      window.localStorage.removeItem(PARENT_CHILD_ID_STORAGE_KEY);
      return;
    }

    window.localStorage.setItem(PARENT_CHILD_ID_STORAGE_KEY, String(selectedParentChildId));
  }, [selectedParentChildId]);

  useEffect(() => {
    if (!selectedChildName || selectedChildName === DEFAULT_CHILD_NAME) {
      window.localStorage.removeItem(PARENT_CHILD_NAME_STORAGE_KEY);
      return;
    }

    window.localStorage.setItem(PARENT_CHILD_NAME_STORAGE_KEY, selectedChildName);
  }, [selectedChildName]);

  const defaultPath = useMemo(() => getDefaultPathByRole(effectiveRole), [effectiveRole]);

  const roleSelectHandlers = {
    onChildSetupComplete: async (parentEmail: string) => {
      await submitParentEmail(parentEmail);
      setAuthRole('ROLE_CHILD');
      navigate('/child/home');
    },
    onParentSetupStart: () => {
      navigate('/parent/select-child');
    },
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          effectiveRole === null ? (
            <LandingPage
              kakaoLoginUrl={getKakaoAuthorizationUrl()}
              onKakaoLogin={() => {
                window.location.assign(getKakaoAuthorizationUrl());
              }}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/setup/pin"
        element={
          effectiveRole === null || effectiveRole === 'ROLE_GUEST' ? (
            <RoleSelectPage
              initialStep="pin"
              onPinComplete={async (pin) => {
                await submitUserPin(pin);
                navigate('/role');
              }}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/role"
        element={
          effectiveRole === 'ROLE_GUEST' ? (
            <RoleSelectPage
              initialStep="role"
              onChildRoleSelect={async () => {
                await submitUserRole('ROLE_CHILD');
                navigate('/role/child-email');
              }}
              onParentSetupStart={async () => {
                await submitUserRole('ROLE_PARENT');
                roleSelectHandlers.onParentSetupStart();
              }}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/role/child-email"
        element={
          effectiveRole === 'ROLE_GUEST' ? (
            <RoleSelectPage
              initialStep="child-email"
              onChildSetupComplete={roleSelectHandlers.onChildSetupComplete}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/parent/select-child"
        element={
          effectiveRole === 'ROLE_GUEST' || effectiveRole === 'ROLE_PARENT' ? (
            <ChildSelectPage
              onSelectComplete={({ childId, childName }) => {
                setSelectedParentChildId(childId);
                setSelectedChildName(childName);
                setAuthRole('ROLE_PARENT');
                navigate('/parent/home');
              }}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/home"
        element={
          effectiveRole === 'ROLE_CHILD' ? (
            <ChildHomePage
              onAccountHistoryClick={({ childName, balance }) =>
                navigate('/child/account-history', {
                  state: { childName, balance },
                })
              }
              onCreditClick={() => navigate('/child/credit')}
              onTransferClick={() => navigate('/child/transfer')}
              onRepaymentClick={() =>
                navigate('/child/store', {
                  state: { initialCategory: 'loan' },
                })
              }
              onProductPageClick={() => navigate('/child/bank-products')}
              onQuestClick={() => navigate('/child/quest')}
              onStoreClick={() => navigate('/child/store')}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/credit"
        element={
          effectiveRole === 'ROLE_CHILD' ? (
            <ChildCreditPage
              onBack={() => navigate('/child/home')}
              onHomeClick={() => navigate('/child/home')}
              onProductPageClick={() => navigate('/child/bank-products')}
              onQuestClick={() => navigate('/child/quest')}
              onStoreClick={() => navigate('/child/store')}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/quest"
        element={
          effectiveRole === 'ROLE_CHILD' ? (
            <ChildQuestPage
              onHomeClick={() => navigate('/child/home')}
              onProductPageClick={() => navigate('/child/bank-products')}
              onStoreClick={() => navigate('/child/store')}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/bank-products"
        element={
          effectiveRole === 'ROLE_CHILD' ? (
            <ChildBankProductsPage
              onHomeClick={() => navigate('/child/home')}
              onStoreClick={() => navigate('/child/store')}
              onQuestClick={() => navigate('/child/quest')}
              onProductClick={(productId) => navigate(`/child/bank-products/${productId}`)}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/bank-products/:productId"
        element={
          effectiveRole === 'ROLE_CHILD' ? (
            <ChildBankProductDetailPage
              onBack={() => navigate('/child/bank-products')}
              onTermsClick={(productId) => navigate(`/child/bank-products/${productId}/terms`)}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/bank-products/:productId/terms"
        element={
          effectiveRole === 'ROLE_CHILD' ? (
            <ChildBankProductTermsPage
              onBack={() => navigate(-1)}
              onAgree={(productId) => navigate(`/child/bank-products/${productId}`)}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/store"
        element={
          effectiveRole === 'ROLE_CHILD' ? (
            <ChildGranaryPage
              onHomeClick={() => navigate('/child/home')}
              onProductPageClick={() => navigate('/child/bank-products')}
              onQuestClick={() => navigate('/child/quest')}
              onProductClick={(payload) =>
                navigate(`/child/store/${payload.productId}`, {
                  state: {
                    category: payload.category,
                    rawProductId: payload.rawProductId,
                    productName: payload.productName,
                    accountNumber: payload.accountNumber,
                  },
                })
              }
              onLoanRepaymentClick={(payload) =>
                navigate('/child/repayment', {
                  state: {
                    source: 'granary-loan',
                    productId: payload.productId,
                    userLoanId: payload.userLoanId,
                    productName: payload.productName,
                  },
                })
              }
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/store/:productId"
        element={
          effectiveRole === 'ROLE_CHILD' ? (
            <ChildGranaryProductHistoryPage
              onBack={() => navigate('/child/store')}
              onTerminateConfirm={() => navigate('/child/store')}
              onTermsClick={(productId) =>
                navigate(`/child/store/${productId}/terms`, {
                  state: (location.state ?? {}) as {
                    category?: string;
                    rawProductId?: string;
                    productName?: string;
                    accountNumber?: string;
                  },
                })
              }
              onLoanRepaymentClick={(payload) =>
                navigate('/child/repayment', {
                  state: {
                    source: 'granary-loan',
                    productId: payload.productId,
                    userLoanId: payload.userLoanId,
                    productName: payload.productName,
                  },
                })
              }
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/store/:productId/terms"
        element={
          effectiveRole === 'ROLE_CHILD' ? (
            <ChildGranaryTermsPage onBack={() => navigate(-1)} />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/transfer"
        element={
          effectiveRole === 'ROLE_CHILD' ? (
            <ChildTransferPage
              onBack={() => {
                const state = (location.state ?? {}) as { source?: string; productId?: string };

                if (state.source === 'granary-saving' && state.productId) {
                  navigate(`/child/store/${state.productId}`);
                  return;
                }

                navigate('/child/home');
              }}
              onTransferSubmit={(payload) =>
                navigate('/child/transfer/auth', {
                  state: {
                    ...payload,
                    ...((location.state ?? {}) as { source?: string; productId?: string }),
                  },
                })
              }
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/transfer/auth"
        element={
          effectiveRole === 'ROLE_CHILD' ? (
            <ChildTransferAuthPage
              onConfirm={() => {
                const state = (location.state ?? {}) as { source?: string; productId?: string };

                if (state.source === 'granary-saving' && state.productId) {
                  navigate(`/child/store/${state.productId}`);
                  return;
                }

                navigate('/child/home');
              }}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/repayment"
        element={
          effectiveRole === 'ROLE_CHILD' ? (
            <ChildRepaymentPage
              onBack={() => {
                const state = (location.state ?? {}) as { source?: string; productId?: string };

                if (state.source === 'granary-loan' && state.productId) {
                  navigate(`/child/store/${state.productId}`);
                  return;
                }

                navigate('/child/home');
              }}
              onRepaymentSubmit={(payload) =>
                navigate('/child/repayment/auth', {
                  state: {
                    ...payload,
                    ...((location.state ?? {}) as { source?: string; productId?: string }),
                  },
                })
              }
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/repayment/auth"
        element={
          effectiveRole === 'ROLE_CHILD' ? (
            <ChildTransferAuthPage
              onConfirm={() => {
                const state = (location.state ?? {}) as { source?: string; productId?: string };

                if (state.source === 'granary-loan' && state.productId) {
                  navigate(`/child/store/${state.productId}`);
                  return;
                }

                navigate('/child/home');
              }}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/account-history"
        element={
          effectiveRole === 'ROLE_CHILD' ? (
            (() => {
              const childAccountHistoryState = (location.state ?? {}) as {
                childName?: string;
                balance?: number;
              };

              return (
                <ChildAccountHistoryPage
                  childName={childAccountHistoryState.childName ?? selectedChildName}
                  balance={childAccountHistoryState.balance}
                  onBack={() => navigate('/child/home')}
                  onTransferClick={() => navigate('/child/transfer')}
                />
              );
            })()
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/parent/home"
        element={
          effectiveRole === 'ROLE_PARENT' ? (
            selectedParentChildId ? (
              <ParentHomePage
                childId={selectedParentChildId}
                onExit={() => {
                  clearSelectedParentChild();
                  navigate('/parent/select-child');
                }}
                onAllowanceSettingClick={() => navigate('/parent/allowance-setting')}
                onDepositHistoryClick={() => navigate('/parent/deposit-history')}
                onLoanPageClick={() => navigate('/parent/loans')}
                onWaitLoanClick={() => navigate('/parent/loans', { state: { initialCategory: 'wait' } })}
                onCreditClick={() => navigate('/parent/credit')}
                onQuestClick={() => navigate('/parent/quest')}
                onWaitQuestClick={() => navigate('/parent/quest')}
                onStoreClick={() => navigate('/parent/store')}
              />
            ) : (
              <Navigate to="/parent/select-child" replace />
            )
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/parent/credit"
        element={
          effectiveRole === 'ROLE_PARENT' ? (
            selectedParentChildId ? (
              <ParentCreditPage
                childId={selectedParentChildId}
                onBack={() => navigate('/parent/home')}
                onHomeClick={() => navigate('/parent/home')}
                onLoanClick={() => navigate('/parent/loans')}
                onQuestClick={() => navigate('/parent/quest')}
                onStoreClick={() => navigate('/parent/store')}
              />
            ) : (
              <Navigate to="/parent/select-child" replace />
            )
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/parent/loans"
        element={
          effectiveRole === 'ROLE_PARENT' ? (
            selectedParentChildId ? (
              <ParentLoanPage
                childId={selectedParentChildId}
                onBack={() => navigate('/parent/home')}
                onHomeClick={() => navigate('/parent/home')}
                onQuestClick={() => navigate('/parent/quest')}
                onStoreClick={() => navigate('/parent/store')}
                onLoanClick={(userLoanId, loan) =>
                  navigate(`/parent/loans/${userLoanId}`, {
                    state: { loan },
                  })
                }
              />
            ) : (
              <Navigate to="/parent/select-child" replace />
            )
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/parent/quest"
        element={
          effectiveRole === 'ROLE_PARENT' ? (
            selectedParentChildId ? (
              <ParentQuestPage
                childId={selectedParentChildId}
                onBack={() => navigate('/parent/home')}
                onHomeClick={() => navigate('/parent/home')}
                onLoanClick={() => navigate('/parent/loans')}
                onStoreClick={() => navigate('/parent/store')}
                onTemplateCreateClick={() => navigate('/parent/quest/templates')}
              />
            ) : (
              <Navigate to="/parent/select-child" replace />
            )
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/parent/quest/templates"
        element={
          effectiveRole === 'ROLE_PARENT' ? (
            selectedParentChildId ? (
              <ParentQuestTemplatePage
                childId={selectedParentChildId}
                onBack={() => navigate('/parent/quest')}
                onUseTemplate={(template) =>
                  navigate('/parent/quest', {
                    state: { template },
                  })
                }
              />
            ) : (
              <Navigate to="/parent/select-child" replace />
            )
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/parent/store"
        element={
          effectiveRole === 'ROLE_PARENT' ? (
            selectedParentChildId ? (
              <ParentStorePage
                childId={selectedParentChildId}
                onBack={() => navigate('/parent/home')}
                onHomeClick={() => navigate('/parent/home')}
                onLoanClick={() => navigate('/parent/loans')}
                onQuestClick={() => navigate('/parent/quest')}
              />
            ) : (
              <Navigate to="/parent/select-child" replace />
            )
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/parent/loans/:userLoanId"
        element={
          effectiveRole === 'ROLE_PARENT' ? (
            selectedParentChildId ? (
              <ParentLoanHistoryPage
                childId={selectedParentChildId}
                onBack={() => navigate('/parent/loans')}
              />
            ) : (
              <Navigate to="/parent/select-child" replace />
            )
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/parent/allowance-setting"
        element={
          effectiveRole === 'ROLE_PARENT' ? (
            selectedParentChildId ? (
              <AllowanceSettingPage
                childId={selectedParentChildId}
                onBack={() => navigate('/parent/home')}
                onComplete={() => navigate('/parent/home')}
              />
            ) : (
              <Navigate to="/parent/select-child" replace />
            )
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/parent/deposit-history"
        element={
          effectiveRole === 'ROLE_PARENT' ? (
            selectedParentChildId ? (
              <DepositHistoryPage
                childId={selectedParentChildId}
                childName={selectedChildName}
                onBack={() => navigate('/parent/home')}
              />
            ) : (
              <Navigate to="/parent/select-child" replace />
            )
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route path="*" element={<Navigate to={defaultPath} replace />} />
    </Routes>
  );
}

export default App;
