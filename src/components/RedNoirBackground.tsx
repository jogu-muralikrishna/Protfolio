export function RedNoirBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0505] to-black" />
      <div className="stars-1 absolute left-0 top-0 h-[1px] w-[1px] bg-transparent animate-[animStar_50s_linear_infinite]" />
      <div className="stars-2 absolute left-0 top-0 h-[2px] w-[2px] bg-transparent animate-[animStar_80s_linear_infinite]" />
      <div
        className="absolute left-1/2 top-1/3 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{
          backgroundColor:
            'color-mix(in srgb, var(--accent-color) 8%, transparent)',
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(circle_at_center,black_40%,transparent_80%)]" />
    </div>
  )
}
