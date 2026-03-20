export type MockCookieRole = 'ROLE_GUEST' | 'ROLE_CHILD' | 'ROLE_PARENT' | null;

interface MockCookieAuthState {
  role: MockCookieRole;
  childName: string;
}

export const mockCookieAuthState: MockCookieAuthState = {
  role: null,
  childName: '김튼튼',
};
