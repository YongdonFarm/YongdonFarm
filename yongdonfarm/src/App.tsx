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
import ParentCreditPage from '@/pages/ParentCreditPage';
import ParentLoanPage from '@/pages/ParentLoanPage';
import ParentLoanHistoryPage from '@/pages/ParentLoanHistoryPage';
import ParentQuestPage from '@/pages/ParentQuestPage';
import ParentStorePage from '@/pages/ParentStorePage';
import RoleSelectPage from '@/pages/RoleSelectPage';
import {
  getKakaoAuthorizationUrl,
  submitParentEmail,
  submitUserPin,
  submitUserRole,
  type AppRole,
} from '@/api/auth';

const DEFAULT_CHILD_NAME = '용돈이';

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
  const [selectedChildName, setSelectedChildName] = useState<string>(DEFAULT_CHILD_NAME);
  const [selectedParentChildId, setSelectedParentChildId] = useState<number | null>(null);
  const pathnameRole = getRoleFromPathname(location.pathname);
  const effectiveRole = pathnameRole ?? authRole;

  useEffect(() => {
    const pathnameRole = getRoleFromPathname(location.pathname);

    if (pathnameRole !== authRole) {
      setAuthRole(pathnameRole);
    }
  }, [authRole, location.pathname]);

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
              onAccountHistoryClick={() => navigate('/child/account-history')}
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
          effectiveRole === 'ROLE_CHILD' ? (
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
          effectiveRole === 'ROLE_PARENT' ? (
            selectedParentChildId ? (
              <ParentHomePage
                childId={selectedParentChildId}
                onExit={() => navigate('/parent/select-child')}
                onAllowanceSettingClick={() => navigate('/parent/allowance-setting')}
                onDepositHistoryClick={() => navigate('/parent/deposit-history')}
                onLoanPageClick={() => navigate('/parent/loans')}
                onCreditClick={() => navigate('/parent/credit')}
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
