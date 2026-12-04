// Mobile layout of the GALLERY (/page-15) and the event reel (/page-11): the moving film strip on top, the
// projected video on the cinema screen (scaled to the width), then the photos as a tappable grid.
import { Link } from 'react-router-dom'
import Artboard from './Artboard'
import { GALLERY_PHOTOS, PhotoFilmstrip, ProjectedVideo } from './GalleryReel'

const imgCosmos = '/assets/event-reel/crimson-wisps-in-the-dark-cosmos1.png'
const imgScreen = '/assets/event-reel/vintage-outdoor-cinema-screen1.png'
const imgStrip = '/assets/event-reel/vintage-sepia-filmstrip-frame2.png'
const imgReel = '/assets/gallery/vintage-wooden-film-reel1.png'
const KALNIA = { fontVariationSettings: '"wdth" 100' }

// Cinema screen art is 908×605; the picture area inside it (same offsets as the desktop frame).
const SCREEN = { w: 908, h: 605, video: { left: 153, top: 47, width: 603, height: 367 } }

export default function GalleryMobile({ title = 'GALLERY', kicker = 'Cultrang · Moments', photos = GALLERY_PHOTOS, reelLink = false }) {
  return (
    <main className="relative isolate overflow-hidden bg-black pb-[64px] pt-[76px] text-white">
      <img alt="" src={imgCosmos} className="pointer-events-none fixed inset-0 -z-10 size-full object-cover object-[50%_70%] opacity-80" />

      <header className="relative mx-auto flex max-w-[620px] items-center justify-between px-[20px]">
        <div>
          <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.28em] text-white/55">{kicker}</p>
          <h1 className="mt-[6px] font-['Kalnia'] text-[clamp(44px,13vw,72px)] leading-none" style={KALNIA}>
            {title}
          </h1>
        </div>
        <img alt="" src={imgReel} className="reel-spin w-[clamp(84px,24vw,140px)] shrink-0 object-contain" aria-hidden />
      </header>

      {/* film strip */}
      <div className="relative mt-[10px] h-[170px] overflow-hidden" aria-label="Photo film strip">
        <PhotoFilmstrip src={imgStrip} height={170} width={1400} secondsPerTile={4.2} photos={photos} style={{ left: -60, top: 0 }} />
      </div>

      {/* cinema screen with the projected video */}
      <div className="mx-auto mt-[4px] max-w-[620px] px-[8px]">
        <Artboard width={SCREEN.w} height={SCREEN.h} style={{ background: 'transparent' }} className="overflow-visible">
          <img alt="" src={imgScreen} className="pointer-events-none absolute inset-0 size-full object-cover" />
          <ProjectedVideo {...SCREEN.video} />
        </Artboard>
      </div>

      {reelLink && (
        <div className="mt-[24px] flex justify-center px-[20px]">
          <Link to="/page-15" className="flex h-[58px] items-center rounded-full border border-[#df8342] bg-[#140000] px-[28px] font-['Madimi_One'] text-[20px] tracking-[0.04em] shadow-[0_6px_0_#000,0_6px_0_1px_#df8342]">
            SELECT THE EVENT REEL
          </Link>
        </div>
      )}

      {/* photo grid */}
      <section className="mx-auto mt-[36px] max-w-[620px] px-[16px]" aria-label="Photos">
        <h2 className="px-[4px] font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.28em] text-white/55">From the archive · {String(photos.length).padStart(2, '0')}</h2>
        <ul className="mt-[14px] grid grid-cols-2 gap-[10px]">
          {photos.map((p, i) => (
            <li key={p.src} className={`overflow-hidden rounded-[18px] border border-white/10 bg-[#140a07] ${i === photos.length - 1 && photos.length % 2 ? 'col-span-2 aspect-[2/1]' : 'aspect-[4/5]'}`}>
              <img alt={p.alt} src={p.src} loading="lazy" className={`size-full ${p.fit === 'contain' ? 'object-contain p-[10px]' : 'object-cover'}`} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
