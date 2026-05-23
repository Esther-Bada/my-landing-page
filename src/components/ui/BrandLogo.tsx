interface Props {
  size?: 'sm' | 'md' | 'lg'
}

export default function BrandLogo({ size = 'md' }: Props) {
  const wordSize =
    size === 'lg' ? 'text-6xl md:text-7xl' :
    size === 'sm' ? 'text-3xl' :
    'text-4xl md:text-5xl'

  const ngSize =
    size === 'lg' ? 'text-3xl md:text-4xl' :
    size === 'sm' ? 'text-xl' :
    'text-2xl md:text-3xl'

  return (
    <div className="flex flex-col items-center select-none px-8">

      {/* Adire-inspired dot arc above */}
      <div className="flex items-end gap-2 mb-6">
        <div className="w-1 h-1   rounded-full bg-gold opacity-30" />
        <div className="w-1 h-1.5 rounded-full bg-gold opacity-50" />
        <div className="w-1.5 h-2 rounded-full bg-gold opacity-70" />
        <div className="w-2 h-2.5 rounded-full bg-gold" />
        <div className="w-1.5 h-2 rounded-full bg-gold opacity-70" />
        <div className="w-1 h-1.5 rounded-full bg-gold opacity-50" />
        <div className="w-1 h-1   rounded-full bg-gold opacity-30" />
      </div>

      {/* Wordmark */}
      <div className="flex items-baseline leading-none">
        <span className={`font-serif ${wordSize} text-adire tracking-wide`}>
          SolaStyle
        </span>
        <span className={`font-serif ${ngSize} text-gold ml-0.5`}>
          NG
        </span>
      </div>

      {/* Tagline */}
      <p className="font-sans text-[9px] tracking-[0.22em] uppercase text-adire/45 mt-3 mb-5 text-center">
        Wear Your Culture · Own Your Style
      </p>

      {/* Decorative rule — thin gold lines with Adire dot in centre */}
      <div className="flex items-center gap-2">
        <div className="h-px w-5  bg-gold/25" />
        <div className="h-px w-8  bg-gold/60" />
        <div className="h-px w-12 bg-gold" />
        <div className="w-2 h-2 rounded-full bg-gold border-2 border-ivory" style={{ boxShadow: '0 0 0 1px #D4A020' }} />
        <div className="h-px w-12 bg-gold" />
        <div className="h-px w-8  bg-gold/60" />
        <div className="h-px w-5  bg-gold/25" />
      </div>

    </div>
  )
}
