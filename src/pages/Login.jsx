// Figma: CULTRANG1 › /page-4 (Desktop 1280×742)
import { useNavigate } from 'react-router-dom'
import Artboard from '../components/Artboard'
import { useIsMobile } from '../components/useIsMobile'

const imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny212 = "/assets/coding/whats-your-favorite-space-photo-v05-c4-z5-e79-mny213.png";
const imgChatGptImageSep212026044209Pm1 = "/assets/home/hero-floating-island.png";
const imgChatGptImageSep212026044551Pm1 = "/assets/login/chat-gpt-image-sep212026044551-pm1.png";
const imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny213 = "/assets/login/whats-your-favorite-space-photo-v05-c4-z5-e79-mny213.svg";
const imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny214 = "/assets/login/whats-your-favorite-space-photo-v05-c4-z5-e79-mny214.svg";

/** Mobile: the island floats above the title, with two full-width pill buttons below. */
function LoginMobile({ onLogin, onBack }) {
  const pill = "flex h-[60px] w-full items-center justify-center rounded-full font-['Rancho'] text-[30px] leading-none text-white transition-transform active:scale-[0.98]"
  return (
    <main className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-black px-[24px] pb-[56px] pt-[84px] text-white">
      <img alt="" src={imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny212} className="pointer-events-none absolute inset-0 -z-10 size-full object-cover opacity-60" />
      <div className="asteroid-drift asteroid-a pointer-events-none absolute bottom-[-40px] left-[-30px] -z-10 w-[34vw] max-w-[200px]" aria-hidden>
        <img alt="" src={imgChatGptImageSep212026044551Pm1} className="w-full object-contain" />
      </div>
      <div className="asteroid-drift asteroid-b pointer-events-none absolute right-[-40px] top-[70px] -z-10 w-[30vw] max-w-[180px] rotate-[109deg]" aria-hidden>
        <img alt="" src={imgChatGptImageSep212026044551Pm1} className="w-full object-contain" />
      </div>
      <div className="asteroid-drift asteroid-c pointer-events-none absolute bottom-[12%] right-[-50px] -z-10 w-[40vw] max-w-[240px] rotate-[46deg]" aria-hidden>
        <img alt="" src={imgChatGptImageSep212026044551Pm1} className="w-full object-contain" />
      </div>

      <img alt="" src={imgChatGptImageSep212026044209Pm1} className="m-float w-[min(76vw,400px)] object-contain" aria-hidden />
      <h1 className="-mt-[6%] font-['Rancho'] text-[clamp(76px,24vw,124px)] leading-none">LOGIN</h1>
      <p className="mt-[6px] text-center font-['Kalnia'] text-[13px] tracking-[0.22em] text-white/60" style={{ fontVariationSettings: '"wdth" 100' }}>
        JOIN THE CONSTELLATION
      </p>
      <div className="mt-[30px] flex w-full max-w-[340px] flex-col gap-[14px]">
        <button
          type="button"
          onClick={onLogin}
          className={`${pill} shadow-[0_10px_30px_rgba(59,144,237,0.25)]`}
          style={{ backgroundImage: `url("${imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny212}")`, backgroundSize: '900px auto', backgroundPosition: '45% 52%' }}
        >
          Login with Google
        </button>
        <button type="button" onClick={onBack} className={`${pill} border border-[#3b90ed] bg-black/30 backdrop-blur-sm`}>
          Back
        </button>
      </div>
    </main>
  )
}

export default function Login() {
  const navigate = useNavigate()
  const isMobile = useIsMobile()
  const goBack = () => (window.history.length > 1 ? navigate(-1) : navigate('/page'))
  if (isMobile) return <LoginMobile onLogin={() => navigate('/page')} onBack={goBack} />

  return (
    <Artboard height={742}>
      <div className="bg-white relative size-full" data-node-id="2:401" data-name="Desktop">
        <div className="absolute bg-black h-[819px] left-[-25px] top-[-77px] w-[1339px]" data-node-id="2:402" />
        <div className="absolute aspect-[2560/1600] bottom-[-84px] left-[-1134px] opacity-62 top-[-814px]" data-node-id="2:403" data-name="whats-your-favorite-space-photo-v0-5c4z5e79mny21 2">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny212} />
        </div>
        <div className="-translate-x-1/2 absolute contents left-[calc(50%+93.96px)] top-[190px]" data-node-id="2:404" data-name="Mask group">
          <div className="absolute h-[199.469px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[36.908px_76.218px] mask-size-[305.912px_64.686px] right-[266.98px] top-[113.78px] w-[468.927px]" data-node-id="2:406" style={{ maskImage: `url("${imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny213}")` }} data-name="whats-your-favorite-space-photo-v0-5c4z5e79mny21 3">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[627.63%] left-[-102.47%] max-w-none top-[-387.28%] w-[380.62%]" src={imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny212} />
            </div>
          </div>
        </div>
        <div className="absolute bg-[rgba(0,0,0,0)] border border-[#3b90ed] border-solid h-[65px] right-[394px] rounded-[39px] top-[264px] w-[262px]" data-node-id="2:407" />
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Rancho'] h-[56px] leading-[normal] left-[743px] not-italic text-[41px] text-center text-white top-[calc(50%-172px)] w-[262px]" data-node-id="2:408">
          Login with Google
        </p>
        <div className="-translate-x-1/2 absolute contents left-[calc(50%+80.04px)] top-[264px]" data-node-id="2:409" data-name="Mask group">
          <div className="absolute flex h-[207.828px] items-center justify-center right-[364.08px] top-[183.6px] w-[488.579px]" data-node-id="2:411">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="h-[207.828px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[29.83px_80.397px] mask-size-[332.088px_64.686px] relative w-[488.579px]" style={{ maskImage: `url("${imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny214}")` }} data-name="whats-your-favorite-space-photo-v0-5c4z5e79mny21 3">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-[627.63%] left-[-102.47%] max-w-none top-[-387.28%] w-[380.62%]" src={imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny212} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['Rancho'] h-[48px] leading-[normal] not-italic right-[468.5px] text-[43px] text-center text-white top-[calc(50%-99px)] translate-x-1/2 w-[355px]" data-node-id="2:412">
          Back
        </p>
        <div className="-translate-x-1/2 absolute h-[459px] left-[calc(50%-126px)] top-[170px] w-[526px]" data-node-id="2:413" data-name="ChatGPT Image Sep 21, 2026, 04_42_09 PM 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep212026044209Pm1} />
        </div>
        <div className="asteroid-drift asteroid-a absolute bottom-[-67px] h-[218px] left-[12px] w-[199px]" data-node-id="2:414" data-name="ChatGPT Image Sep 21, 2026, 04_45_51 PM 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep212026044551Pm1} />
        </div>
        <div className="absolute flex h-[259.6px] items-center justify-center right-[-92.3px] top-[10px] w-[271.298px]" data-node-id="2:415">
          <div className="flex-none rotate-[109.19deg]">
            <div className="asteroid-drift asteroid-b h-[218px] relative w-[199px]" data-name="ChatGPT Image Sep 21, 2026, 04_45_51 PM 2">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep212026044551Pm1} />
            </div>
          </div>
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Rancho'] h-[212px] leading-[normal] left-[299px] not-italic text-[99px] text-center text-white top-[calc(50%-181px)] w-[430px]" data-node-id="2:416">
          LOGIN
        </p>
        <div className="absolute bottom-[-22.55px] flex h-[418.555px] items-center justify-center right-[88.78px] w-[419.221px]" data-node-id="2:417">
          <div className="flex-none rotate-[46.01deg]">
            <div className="asteroid-drift asteroid-c h-[309.576px] relative w-[282.913px]" data-name="ChatGPT Image Sep 21, 2026, 04_45_51 PM 3">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep212026044551Pm1} />
            </div>
          </div>
        </div>

        {/* Interactive buttons (UI only — no auth wired up) */}
        <button
          type="button"
          aria-label="Login with Google"
          onClick={() => navigate('/page')}
          className="hotspot absolute left-[581px] top-[190px] h-[65px] w-[306px]"
        />
        <button
          type="button"
          aria-label="Back"
          onClick={goBack}
          className="hotspot absolute left-[624px] top-[264px] h-[65px] w-[262px]"
        />
      </div>
    </Artboard>
  )
}
