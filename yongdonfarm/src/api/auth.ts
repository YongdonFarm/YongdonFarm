const DEFAULT_AUTH_SERVER_URL = 'https://api.yongdonfarm.site';

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, '');

export const getAuthServerBaseUrl = () => {
  const configuredBaseUrl = import.meta.env.VITE_AUTH_SERVER_URL;

  if (typeof configuredBaseUrl === 'string' && configuredBaseUrl.trim().length > 0) {
    return trimTrailingSlash(configuredBaseUrl);
  }

  return DEFAULT_AUTH_SERVER_URL;
};

export const getKakaoAuthorizationUrl = () =>
  `${getAuthServerBaseUrl()}/oauth2/authorization/kakao`;
