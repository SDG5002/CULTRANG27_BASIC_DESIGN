// Figma: CULTRANG1 › /page-18 (Desktop 1280×1692) — Cultural Events (replaces /page-9).
// Same layout as /page-6 (Technical Events) with its own title and floating island.
import { Link } from 'react-router-dom'
import Artboard from '../components/Artboard'
import EventCategoryMobile from '../components/EventCategoryMobile'
import { useIsMobile } from '../components/useIsMobile'

const imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny213 = "/assets/coding/whats-your-favorite-space-photo-v05-c4-z5-e79-mny213.png";
const imgCulturalArtsStageOnFloatingIsland1 = "/assets/cultural-events/cultural-arts-stage-on-floating-island1.png";
const imgChatGptImageSep252026011150Pm4 = "/assets/coding/chat-gpt-image-sep252026011150-pm7.png";
const imgBackground = "/assets/technical-events/background.svg";
const imgBackground1 = "/assets/technical-events/background1.svg";
const imgConstellationLines = "/assets/technical-events/constellation-lines.svg";
const imgConstellationDots = "/assets/technical-events/constellation-dots.svg";

export default function CulturalEvents() {
  if (useIsMobile()) return <EventCategoryMobile title="CULTURAL EVENTS" island={imgCulturalArtsStageOnFloatingIsland1} />
  return (
    <Artboard height={1692}>
      <div className="bg-white relative size-full" data-node-id="2:438" data-name="Desktop">
        <div className="absolute contents left-[-903px] top-[-1132px]" data-node-id="2:439" data-name="BACKGROUND_IMAGES">
          <div className="absolute bg-black inset-[0_0_-33px_-59px]" data-node-id="2:440" />
          <div className="-translate-y-1/2 absolute aspect-[2560/1600] left-0 opacity-62 right-[-1050px] top-[calc(50%+188px)]" data-node-id="2:441" data-name="whats-your-favorite-space-photo-v0-5c4z5e79mny21 3">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny213} />
          </div>
          <div className="absolute flex h-[1491.255px] items-center justify-center left-[-903px] top-[-1132px] w-[2351.866px]" data-node-id="2:442">
            <div className="flex-none rotate-[179.13deg]">
              <div className="h-[1456px] opacity-62 relative w-[2330px]" data-name="whats-your-favorite-space-photo-v0-5c4z5e79mny21 4">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny213} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-[432px] left-[360px] top-[220px] w-[642px]" data-node-id="18:81" data-name="Cultural Arts Stage on Floating Island 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCulturalArtsStageOnFloatingIsland1} />
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Rancho'] h-[212px] leading-[normal] left-[389px] not-italic text-[99px] text-center text-white top-[146px] w-[430px]" data-node-id="18:113">
          CULTURAL EVENTS
        </p>
        <div className="absolute contents left-[-105px] top-[498px]" data-node-id="2:445" data-name="EVENT_BUBBLES">
          <div className="absolute contents left-[-105px] top-[1013px]" data-node-id="2:446" data-name="ELECTRONICS AND ROBOTICS">
            <div className="absolute bottom-[29.97px] flex h-[649.035px] items-center justify-center left-[-105px] w-[645.689px]" data-node-id="2:447">
              <div className="flex-none rotate-[-56.12deg]">
                <div className="h-[460.372px] relative w-[472.644px]" data-name="ChatGPT Image Sep 25, 2026, 01_11_50 PM 4">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep252026011150Pm4} />
                </div>
              </div>
            </div>
            <div className="-translate-x-1/2 [word-break:break-word] absolute font-['Rancho'] h-[249px] leading-[0] left-[228.5px] not-italic text-[43px] text-center text-white top-[calc(50%+441px)] w-[383px] whitespace-pre-wrap" data-node-id="2:448">
              <p className="leading-[normal] mb-0">{`ELECTRONICS AND `}</p>
              <p className="leading-[normal]">ROBOTICS</p>
            </div>
          </div>
          <div className="-translate-y-1/2 absolute contents left-[172px] top-1/2" data-node-id="2:449" data-name="CODING">
            <div className="-translate-y-1/2 absolute h-[272px] left-[172px] top-1/2 w-[279px]" data-node-id="2:450" data-name="ChatGPT Image Sep 25, 2026, 01_11_50 PM 1">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep252026011150Pm4} />
            </div>
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Rancho'] h-[51px] leading-[normal] left-[311px] not-italic text-[58px] text-center text-white top-[calc(50%-36px)] w-[172px]" data-node-id="2:451">
              CODING
            </p>
          </div>
          <div className="absolute contents left-[797.64px] top-[933.3px]" data-node-id="2:452" data-name="WEB DEVELOPEMENT">
            <div className="absolute h-[332px] left-[895px] top-[1021px] w-[323px]" data-node-id="2:453" data-name="background">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBackground} />
            </div>
            <div className="absolute bottom-[245.81px] flex h-[512.886px] items-center justify-center right-[-29.2px] w-[511.555px]" data-node-id="2:454">
              <div className="flex-none rotate-[-50.64deg]">
                <div className="h-[359.171px] relative w-[368.745px]" data-name="ChatGPT Image Sep 25, 2026, 01_11_50 PM 3">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep252026011150Pm4} />
                </div>
              </div>
            </div>
            <p className="[word-break:break-word] absolute font-['Rancho'] h-[160px] leading-[normal] not-italic right-[222px] text-[39px] text-center text-white top-[calc(50%+277px)] translate-x-1/2 w-[228px]" data-node-id="2:455">
              WEB DEVELOPEMENT
            </p>
          </div>
          <div className="-translate-y-1/2 absolute contents right-[-15.15px] top-[calc(50%-135.83px)]" data-node-id="2:456" data-name="TECHNICAL_DESIGN">
            <div className="-translate-y-1/2 absolute flex h-[424.332px] items-center justify-center right-[-15.15px] top-[calc(50%-135.83px)] w-[422.151px]" data-node-id="2:457">
              <div className="flex-none rotate-[-56.12deg]">
                <div className="h-[301px] relative w-[309px]" data-name="ChatGPT Image Sep 25, 2026, 01_11_50 PM 2">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep252026011150Pm4} />
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] absolute font-['Rancho'] h-[249px] leading-[0] not-italic right-[189.5px] text-[43px] text-center text-white top-[calc(50%-189px)] translate-x-1/2 w-[383px] whitespace-pre-wrap" data-node-id="2:458">
              <p className="leading-[normal] mb-0">{`TECHNICAL `}</p>
              <p className="leading-[normal]">DESIGN</p>
            </div>
          </div>
          <div className="absolute contents left-[348px] top-[801px]" data-node-id="2:459" data-name="MISCELLANEOUS">
            <div className="absolute h-[352px] left-[479px] top-[919px] w-[348px]" data-node-id="2:460" data-name="background">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBackground1} />
            </div>
            <div className="-translate-x-1/2 absolute flex h-[587.991px] items-center justify-center left-[calc(50%+0.48px)] top-[801px] w-[584.96px]" data-node-id="2:461">
              <div className="flex-none rotate-[-56.12deg]">
                <div className="h-[417.073px] relative w-[428.19px]" data-name="ChatGPT Image Sep 25, 2026, 01_11_50 PM 5">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep252026011150Pm4} />
                </div>
              </div>
            </div>
            <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Rancho'] h-[160px] leading-[normal] left-[633px] not-italic text-[39px] text-center text-white top-[calc(50%+214px)] w-[308px]" data-node-id="2:462">
              MISCELLANEOUS
            </p>
          </div>
        </div>
        <div className="absolute contents left-[307px] top-[497px]" data-node-id="2:463" data-name="Constellation">
          <div className="absolute h-[926px] left-[307px] top-[497px] w-[790.5px]" data-node-id="2:464" data-name="Constellation_lines">
            <div className="absolute inset-[0_-0.13%_-0.13%_-0.11%]">
              <img alt="" className="block max-w-none size-full" src={imgConstellationLines} />
            </div>
          </div>
          <div className="absolute h-[889px] left-[376px] top-[541px] w-[727px]" data-node-id="2:469" data-name="Constellation_dots">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgConstellationDots} />
          </div>
        </div>

        {/* Every event bubble opens the event details page (/page-7) */}
        <Link to="/page-7" aria-label="Coding events" className="hotspot left-[186px] top-[720px] h-[248px] w-[248px]" />
        <Link to="/page-7" aria-label="Technical design events" className="hotspot left-[954px] top-[574px] h-[272px] w-[272px]" />
        <Link to="/page-7" aria-label="Miscellaneous events" className="hotspot left-[452px] top-[902px] h-[368px] w-[368px]" />
        <Link to="/page-7" aria-label="Web development events" className="hotspot left-[896px] top-[1024px] h-[320px] w-[320px]" />
        <Link to="/page-7" aria-label="Electronics and robotics events" className="hotspot left-[16px] top-[1130px] h-[420px] w-[420px]" />
      </div>
    </Artboard>
  )
}
