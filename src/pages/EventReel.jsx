// Figma: CULTRANG1 › /page-11 (Desktop 1280×742) — event reel. (The GALLERY page is now /page-15.)
// Uses the same moving photo strip and projected video as the gallery.
import { Link } from 'react-router-dom'
import Artboard from '../components/Artboard'
import { NAV_HEIGHT } from '../components/SiteNav'
import { PhotoFilmstrip, ProjectedVideo } from '../components/GalleryReel'
import GalleryMobile from '../components/GalleryMobile'
import { useIsMobile } from '../components/useIsMobile'

const imgCrimsonWispsInTheDarkCosmos1 = "/assets/event-reel/crimson-wisps-in-the-dark-cosmos1.png";
const imgVintageOutdoorCinemaScreen1 = "/assets/event-reel/vintage-outdoor-cinema-screen1.png";
const imgVintageProjectorWithGoldenBeam1 = "/assets/event-reel/vintage-projector-with-golden-beam1.png";
const imgVintageSepiaFilmstripFrame2 = "/assets/event-reel/vintage-sepia-filmstrip-frame2.png";
const imgVintageFilmReelEventButton1 = "/assets/event-reel/vintage-film-reel-event-button1.png";

export default function EventReel() {
  if (useIsMobile()) return <GalleryMobile title="EVENT REEL" kicker="Cultrang · Highlights" reelLink />
  return (
    <Artboard height={742} topInset={NAV_HEIGHT}>
      <div className="bg-white relative size-full" data-node-id="2:630" data-name="Desktop">
        <div className="absolute bg-black h-[819px] left-[-25px] top-[-77px] w-[1339px]" data-node-id="2:631" />
        <div className="absolute h-[941px] left-[-349px] top-[17px] w-[1672px]" data-node-id="2:632" data-name="Crimson Wisps in the Dark Cosmos 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCrimsonWispsInTheDarkCosmos1} />
        </div>
        <div className="absolute bottom-[-77.41px] contents left-[238px]" data-node-id="2:633">
          <div className="absolute bottom-[-77.41px] h-[605.411px] right-[133.88px] w-[908.116px]" data-node-id="2:634" data-name="Vintage Outdoor Cinema Screen 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgVintageOutdoorCinemaScreen1} />
          </div>
          <div className="absolute bottom-[114px] h-[367px] left-[391px] w-[603px]" data-node-id="2:636" data-name="Crimson Wisps in the Dark Cosmos 2">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[108.17%] left-[-7.16%] max-w-none top-[-1.63%] w-[116.98%]" src={imgCrimsonWispsInTheDarkCosmos1} />
            </div>
          </div>
          {/* The projector plays the gallery video on the screen */}
          <ProjectedVideo left={391} top={261} width={603} height={367} />
        </div>
        {/* Projected light flickering on the screen (sits under the projector) */}
        <div aria-hidden className="projector-screen-glow pointer-events-none absolute left-[300px] top-[235px] h-[430px] w-[700px]" />
        <div className="absolute bottom-[-17.39px] flex h-[424.301px] items-center justify-center left-[-33.92px] w-[634.536px]" data-node-id="2:660">
          <div className="flex-none rotate-[-0.21deg]">
            <div className="h-[422.005px] relative w-[633.007px]" data-name="Vintage Projector with Golden Beam 1">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgVintageProjectorWithGoldenBeam1} />
              {/* Live projector light: a brighter copy of just the beam + a lens glow, flickering */}
              <img alt="" aria-hidden className="projector-beam absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgVintageProjectorWithGoldenBeam1} />
              <div aria-hidden className="projector-lens" />
            </div>
          </div>
        </div>
        {/* Film strip across the top — loops continuously (replaces the two static strips) */}
        <PhotoFilmstrip src={imgVintageSepiaFilmstripFrame2} height={263.266} width={1900} className="rotate-[4.2deg]" style={{ left: -310, top: -41.75 }} />
        <div className="absolute h-[249px] right-[-430px] top-[23px] w-[599px]" data-node-id="2:663" data-name="Vintage Film Reel Event Button 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgVintageFilmReelEventButton1} />
        </div>
        <div className="absolute contents right-[-132px] top-[86px]" data-node-id="2:664">
          <div className="absolute bg-black border border-[#df8342] border-solid h-[103px] right-[-42px] rounded-[74px] top-[86px] w-[206px]" data-node-id="2:665" />
          <div className="absolute bg-[#140000] border border-[#df8342] border-solid h-[102px] right-[-47px] rounded-[74px] top-[93px] w-[206px]" data-node-id="2:666" />
          <div className="[word-break:break-word] absolute font-['Madimi_One'] h-[33px] leading-[0] not-italic right-[134px] text-[24px] text-white top-[111px] translate-x-full w-[266px] whitespace-pre-wrap" data-node-id="2:667">
            <p className="leading-[normal] mb-0">{`SELECT  THE`}</p>
            <p className="leading-[normal]">{` EVENT REEL`}</p>
          </div>
        </div>

        {/* Interactive areas */}
        <Link to="/page-15" aria-label="Select the event reel (opens the gallery)" className="hotspot left-[1116px] top-[86px] h-[109px] w-[164px]" />
      </div>
    </Artboard>
  )
}
