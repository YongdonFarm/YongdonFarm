import { motion } from 'framer-motion';
import mainLogo from '@/assets/icons/main-logo.png';
import kakaoLoginButton from '@/assets/icons/kakao-login.svg';

interface LandingPageProps {
  onKakaoLogin?: () => void;
  kakaoLoginUrl?: string;
}

const LandingPage = ({ onKakaoLogin, kakaoLoginUrl }: LandingPageProps) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,_#FFF8E0_0%,_#F8EFC8_48%,_#F2E4D0_100%)] text-[var(--yd-text)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,_rgba(255,224,108,0.88),_transparent_72%)]" />
      <div className="pointer-events-none absolute -left-16 top-24 h-48 w-48 rounded-full bg-[#eed47f]/35 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-40 h-56 w-56 rounded-full bg-[#cfa15b]/20 blur-3xl" />

      <main className="relative mx-auto flex min-h-screen w-full max-w-[520px] flex-col px-5 pb-8 pt-8 sm:px-8">
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-center"
        >
          <div className="mx-auto w-full max-w-[340px] sm:max-w-[400px]">
            <img src={mainLogo} alt="Yongdon Farm" className="w-full object-contain" />
          </div>
          <p className="mx-auto mt-2 max-w-[340px] text-[13px] font-semibold leading-6 text-[#745936] sm:text-[15px]">
            아이들의 경제 지능이 쑥쑥 자라는 공간
          </p>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          className="mt-6"
        >
          <div className="relative overflow-hidden rounded-[40px] border border-[var(--yd-border)] bg-[linear-gradient(180deg,_rgba(255,252,245,0.82)_0%,_rgba(255,244,214,0.92)_100%)] px-6 py-7 shadow-[0_28px_48px_rgba(126,96,35,0.14)]">
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,_rgba(168,120,40,0)_0%,_rgba(168,120,40,0.12)_100%)]" />

            <div className="rounded-[32px] bg-[linear-gradient(180deg,_#fff8df_0%,_#f4e2a2_100%)] px-6 py-7 text-center shadow-[inset_0_-12px_20px_rgba(161,118,29,0.08)]">
              <p className="text-[15px] font-black text-[#6a4b22] sm:text-[17px]">
                용돈이 자라고 금융 습관이 익어가는 우리 가족의 작은 농장
              </p>
              <p className="mt-2 text-[13px] font-semibold text-[#7a6241] sm:text-[14px]">
                부모와 아이가 함께 시작하는 쉽고 즐거운 금융 습관.
              </p>
            </div>

            <div className="relative mt-4 rounded-[24px] border border-white/60 bg-[rgba(255,251,242,0.84)] px-4 py-4 shadow-[0_14px_28px_rgba(112,82,24,0.10)] backdrop-blur">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#9a7934]">
                AI Coach Pungi
              </p>
              <p className="mt-2 text-[13px] font-semibold text-[#6a5130]">
                풍이와 함께 오늘의 용돈 계획을 세워보세요.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative mt-6"
            >
              <a
                href={kakaoLoginUrl}
                onClick={(event) => {
                  if (!kakaoLoginUrl) {
                    event.preventDefault();
                    onKakaoLogin?.();
                  }
                }}
                className="block w-full rounded-[26px] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FEE500]/60"
                aria-label="Login with Kakao"
              >
                <motion.img
                  src={kakaoLoginButton}
                  alt="Login with Kakao"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ y: 1, scale: 0.985 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className="w-full rounded-[26px] shadow-[0_14px_26px_rgba(98,71,20,0.22)]"
                />
              </a>
            </motion.div>
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default LandingPage;
