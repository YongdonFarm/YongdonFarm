import { useMemo, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import AllowanceSettingPage from '@/pages/AllowanceSettingPage';
import ChildHomePage from '@/pages/ChildHomePage';
import ChildSelectPage from '@/pages/ChildSelectPage';
import DepositHistoryPage from '@/pages/DepositHistoryPage';
import LandingPage from '@/pages/LandingPage';
import ParentHomePage from '@/pages/ParentHomePage';
import RoleSelectPage from '@/pages/RoleSelectPage';
import { mockCookieAuthState, type MockCookieRole } from '@/mocks/auth';

const getDefaultPathByRole = (role: MockCookieRole) => {
  if (role === null) return '/';
  if (role === 'ROLE_GUEST') return '/role';
  if (role === 'ROLE_CHILD') return '/child/home';
  return '/parent/home';
};

function App() {
  const navigate = useNavigate();
  const [authRole, setAuthRole] = useState<MockCookieRole>(mockCookieAuthState.role);
  const [selectedChildName, setSelectedChildName] = useState<string>(mockCookieAuthState.childName);

  const defaultPath = useMemo(() => getDefaultPathByRole(authRole), [authRole]);

  const roleSelectHandlers = {
    onChildHomeEnter: (childName: string) => {
      setSelectedChildName(childName);
      setAuthRole('ROLE_CHILD');
      navigate('/child/home');
    },
    onParentCodeComplete: () => {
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
            <RoleSelectPage initialStep="role" {...roleSelectHandlers} />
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
              onExit={() => {
                setAuthRole('ROLE_GUEST');
                navigate('/role');
              }}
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
