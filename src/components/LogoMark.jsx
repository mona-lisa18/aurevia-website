import logo1 from '../assets/logo1.png'
import logo2 from '../assets/logo2.png'

const logoSources = {
  primary: logo2,
  editorial: logo1,
}

export function LogoMark({
  className = 'h-9 w-9',
  variant = 'primary',
  alt = 'Aurevia Creative Design Studio logo',
}) {
  const src = logoSources[variant] || logo2

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#F4E9DB] ring-1 ring-[#F0C97D]/70 shadow-[0_6px_18px_-6px_rgba(212,160,74,0.55)] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full scale-[1.14] object-cover object-center"
        draggable="false"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-tr from-black/5 via-transparent to-white/25"
      />
    </span>
  )
}
