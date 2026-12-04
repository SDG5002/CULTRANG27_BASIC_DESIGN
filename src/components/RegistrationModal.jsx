import { useEffect, useState } from 'react'

const imgEarth = '/assets/page26/earth.png'
const imgTechnical = '/assets/page26/technical.png'
const imgCultural = '/assets/page26/cultural.png'
const KALNIA = { fontVariationSettings: '"wdth" 100' }

const FIELD =
  'w-full rounded-[14px] border border-white/15 bg-white/[0.06] px-4 py-3 text-[15px] text-white placeholder-white/40 outline-none transition focus:border-[#7b5cff] focus:bg-white/[0.09] focus:ring-2 focus:ring-[#7b5cff]/40'

export default function RegistrationModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  useEffect(() => {
    if (!open) setSubmitted(false)
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Registration">
      <button
        type="button"
        aria-label="Close registration"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-[560px] overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-[#1a0a33] via-[#0d0620] to-[#05030d] shadow-[0_30px_120px_rgba(80,40,160,0.45)]">
        {/* starfield + planets */}
        <div className="pointer-events-none absolute inset-0 opacity-90 [background:radial-gradient(1px_1px_at_20px_30px,#fff,transparent),radial-gradient(1px_1px_at_80px_120px,#fff,transparent),radial-gradient(1.5px_1.5px_at_150px_60px,#fff,transparent),radial-gradient(1px_1px_at_210px_180px,#fff,transparent),radial-gradient(1.5px_1.5px_at_270px_40px,#fff,transparent),radial-gradient(1px_1px_at_330px_200px,#fff,transparent)] [background-size:350px_250px]" />
        <img alt="" className="planet-spin pointer-events-none absolute -right-14 -top-14 h-40 w-40 object-contain opacity-80" src={imgCultural} />
        <img alt="" className="planet-spin pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 object-contain opacity-70" src={imgTechnical} />
        <img alt="" className="pointer-events-none absolute bottom-6 right-8 h-12 w-12 object-contain opacity-60" src={imgEarth} />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="ui-link absolute right-4 top-4 z-10 flex size-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
        >
          ✕
        </button>

        <div className="relative px-7 py-9 sm:px-10">
          <p className="font-['Kalnia'] text-[13px] uppercase tracking-[0.3em] text-[#9aa7ff]" style={KALNIA}>Cultrang</p>
          <h2 className="mt-1 font-['Kalnia'] text-[32px] leading-tight text-white" style={KALNIA}>
            Register for the Constellation
          </h2>
          <p className="mt-2 text-[14px] text-white/60">Secure your spot under the stars — fill in your details below.</p>

          {submitted ? (
            <div className="mt-8 rounded-[18px] border border-[#7b5cff]/40 bg-[#7b5cff]/10 px-6 py-8 text-center">
              <p className="font-['Kalnia'] text-[22px] text-white" style={KALNIA}>You're in! ✨</p>
              <p className="mt-2 text-[14px] text-white/70">We'll send event details to your inbox shortly.</p>
              <button
                type="button"
                onClick={onClose}
                className="ui-link mt-6 rounded-full bg-gradient-to-r from-[#3c1c7b] to-[#1f92cb] px-8 py-2.5 text-[15px] font-medium text-white transition hover:opacity-90"
              >
                Done
              </button>
            </div>
          ) : (
            <form
              className="mt-7 flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault()
                setSubmitted(true)
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input required name="name" placeholder="Full name" className={FIELD} />
                <input required name="college" placeholder="College / Institute" className={FIELD} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input required type="email" name="email" placeholder="Email address" className={FIELD} />
                <input required type="tel" name="phone" placeholder="Phone number" className={FIELD} />
              </div>
              <select required name="event" defaultValue="" className={FIELD}>
                <option value="" disabled>Select an event</option>
                <option>Technical Events</option>
                <option>Cultural Events</option>
                <option>Both</option>
              </select>

              <button
                type="submit"
                className="ui-link mt-3 rounded-full bg-gradient-to-r from-[#3c1c7b] via-[#5a3ea8] to-[#1f92cb] py-3.5 text-[16px] font-medium text-white shadow-[0_8px_30px_rgba(80,60,200,0.45)] transition hover:opacity-90"
              >
                Confirm Registration
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
