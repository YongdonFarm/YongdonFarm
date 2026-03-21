import { useMemo, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import AllowanceSettingPage from '@/pages/AllowanceSettingPage';
import ChildAccountHistoryPage from '@/pages/ChildAccountHistoryPage';
import ChildHomePage from '@/pages/ChildHomePage';
import ChildRepaymentPage from '@/pages/ChildRepaymentPage';
import ChildTransferAuthPage from '@/pages/ChildTransferAuthPage';
import ChildTransferPage from '@/pages/ChildTransferPage';
import ChildSelectPage from '@/pages/ChildSelectPage';
import DepositHistoryPage from '@/pages/DepositHistoryPage';
import LandingPage from '@/pages/LandingPage';
import ParentHomePage from '@/pages/ParentHomePage';
import RoleSelectPage from '@/pages/RoleSelectPage';
import { mockCookieAuthState, type MockCookieRole } from '@/mocks/auth';

const getDefaultPathByRole = (role: MockCookieRole) => {
  if (role === null) return '/';
  if (role === 'ROLE_GUEST') return '/setup/pin';
  if (role === 'ROLE_CHILD') return '/child/home';
  return '/parent/home';
};

function App() {
  const navigate = useNavigate();
  const [authRole, setAuthRole] = useState<MockCookieRole>(mockCookieAuthState.role);
  const [selectedChildName, setSelectedChildName] = useState<string>(mockCookieAuthState.childName);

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
              onKakaoLogin={() => {
                setAuthRole('ROLE_GUEST');
                navigate('/setup/pin');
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
          authRole === 'ROLE_GUEST' ? (
            <RoleSelectPage initialStep="pin" onPinComplete={() => navigate('/role')} />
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
              onTransferClick={() => navigate('/child/transfer')}
              onRepaymentClick={() => navigate('/child/repayment')}
              onExit={() => {
                setAuthRole('ROLE_GUEST');
                navigate('/setup/pin');
              }}
            />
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
              onBack={() => navigate('/child/home')}
              onTransferSubmit={(payload) =>
                navigate('/child/transfer/auth', {
                  state: payload,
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
              onConfirm={() => navigate('/child/home')}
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
              onBack={() => navigate('/child/home')}
              onRepaymentSubmit={(payload) =>
                navigate('/child/repayment/auth', {
                  state: payload,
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
              onConfirm={() => navigate('/child/home')}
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
