import { useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import AllowanceSettingPage from '@/pages/AllowanceSettingPage';
import ChildAccountHistoryPage from '@/pages/ChildAccountHistoryPage';
import ChildBankProductDetailPage from '@/pages/ChildBankProductDetailPage';
import ChildBankProductTermsPage from '@/pages/ChildBankProductTermsPage';
import ChildCreditPage from '@/pages/ChildCreditPage';
import ChildBankProductsPage from '@/pages/ChildBankProductsPage';
import ChildGranaryPage from '@/pages/ChildGranaryPage';
import ChildGranaryProductHistoryPage from '@/pages/ChildGranaryProductHistoryPage';
import ChildGranaryTermsPage from '@/pages/ChildGranaryTermsPage';
import ChildHomePage from '@/pages/ChildHomePage';
import ChildQuestPage from '@/pages/ChildQuestPage';
import ChildRepaymentPage from '@/pages/ChildRepaymentPage';
import ChildSelectPage from '@/pages/ChildSelectPage';
import ChildTransferAuthPage from '@/pages/ChildTransferAuthPage';
import ChildTransferPage from '@/pages/ChildTransferPage';
import DepositHistoryPage from '@/pages/DepositHistoryPage';
import LandingPage from '@/pages/LandingPage';
import ParentHomePage from '@/pages/ParentHomePage';
import RoleSelectPage from '@/pages/RoleSelectPage';
import { getKakaoAuthorizationUrl, submitUserPin } from '@/api/auth';
import { mockCookieAuthState, type MockCookieRole } from '@/mocks/auth';

const getDefaultPathByRole = (role: MockCookieRole) => {
  if (role === null) return '/';
  if (role === 'ROLE_GUEST') return '/setup/pin';
  if (role === 'ROLE_CHILD') return '/child/home';
  return '/parent/home';
};

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [authRole, setAuthRole] = useState<MockCookieRole>(mockCookieAuthState.role);
  const [selectedChildName, setSelectedChildName] = useState<string>(mockCookieAuthState.childName);

  useEffect(() => {
    if (authRole === null && location.pathname === '/setup/pin') {
      setAuthRole('ROLE_GUEST');
    }
  }, [authRole, location.pathname]);

  const defaultPath = useMemo(() => getDefaultPathByRole(authRole), [authRole]);

  const roleSelectHandlers = {
    onChildSetupComplete: (childName: string) => {
      setSelectedChildName(childName);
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
          authRole === null ? (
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
          authRole === null || authRole === 'ROLE_GUEST' ? (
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
          authRole === 'ROLE_GUEST' ? (
            <RoleSelectPage
              initialStep="role"
              onChildRoleSelect={() => navigate('/role/child-email')}
              onParentSetupStart={roleSelectHandlers.onParentSetupStart}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/role/child-email"
        element={
          authRole === 'ROLE_GUEST' ? (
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
          authRole === 'ROLE_GUEST' || authRole === 'ROLE_PARENT' ? (
            <ChildSelectPage
              onSelectComplete={(childName) => {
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
          authRole === 'ROLE_CHILD' ? (
            <ChildHomePage
              childName={selectedChildName}
              onAccountHistoryClick={() => navigate('/child/account-history')}
              onCreditClick={() => navigate('/child/credit')}
              onTransferClick={() => navigate('/child/transfer')}
              onRepaymentClick={() => navigate('/child/repayment')}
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
          authRole === 'ROLE_CHILD' ? (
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
          authRole === 'ROLE_CHILD' ? (
            <ChildQuestPage
              reviewScore={3.4}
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
          authRole === 'ROLE_CHILD' ? (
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
          authRole === 'ROLE_CHILD' ? (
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
          authRole === 'ROLE_CHILD' ? (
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
          authRole === 'ROLE_CHILD' ? (
            <ChildGranaryPage
              onHomeClick={() => navigate('/child/home')}
              onProductPageClick={() => navigate('/child/bank-products')}
              onQuestClick={() => navigate('/child/quest')}
              onProductClick={(productId) => navigate(`/child/store/${productId}`)}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/store/:productId"
        element={
          authRole === 'ROLE_CHILD' ? (
            <ChildGranaryProductHistoryPage
              onBack={() => navigate('/child/store')}
              onTerminateConfirm={() => navigate('/child/store')}
              onTermsClick={(productId) => navigate(`/child/store/${productId}/terms`)}
              onSavingTransferClick={(payload) =>
                navigate('/child/transfer', {
                  state: {
                    source: 'granary-saving',
                    productId: payload.productId,
                    productName: payload.productName,
                    receiverAccountNumber: payload.accountNumber,
                  },
                })
              }
              onLoanRepaymentClick={(payload) =>
                navigate('/child/repayment', {
                  state: {
                    source: 'granary-loan',
                    productId: payload.productId,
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
          authRole === 'ROLE_CHILD' ? (
            <ChildGranaryTermsPage childName={selectedChildName} onBack={() => navigate(-1)} />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/child/transfer"
        element={
          authRole === 'ROLE_CHILD' ? (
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
          authRole === 'ROLE_CHILD' ? (
            <ChildTransferAuthPage
              onBack={() => navigate('/child/transfer')}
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
          authRole === 'ROLE_CHILD' ? (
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
          authRole === 'ROLE_CHILD' ? (
            <ChildTransferAuthPage
              onBack={() => navigate('/child/repayment')}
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
          authRole === 'ROLE_CHILD' ? (
            <ChildAccountHistoryPage
              childName={selectedChildName}
              onBack={() => navigate('/child/home')}
              onTransferClick={() => navigate('/child/transfer')}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/parent/home"
        element={
          authRole === 'ROLE_PARENT' ? (
            <ParentHomePage
              childName={selectedChildName}
              onExit={() => navigate('/parent/select-child')}
              onAllowanceSettingClick={() => navigate('/parent/allowance-setting')}
              onDepositHistoryClick={() => navigate('/parent/deposit-history')}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/parent/allowance-setting"
        element={
          authRole === 'ROLE_PARENT' ? (
            <AllowanceSettingPage
              onBack={() => navigate('/parent/home')}
              onComplete={() => navigate('/parent/home')}
            />
          ) : (
            <Navigate to={defaultPath} replace />
          )
        }
      />

      <Route
        path="/parent/deposit-history"
        element={
          authRole === 'ROLE_PARENT' ? (
            <DepositHistoryPage onBack={() => navigate('/parent/home')} />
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
