import React from 'react'

const Left = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-zinc-900 select-none">
      {/* Background Model Image */}
      <img
        src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1887&auto=format&fit=crop"
        alt="Wear What's Next"
        className="w-full h-full object-cover object-top"
      />

      {/* Bottom Dark Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

      {/* Bottom Overlay Tagline */}
      <div className="absolute bottom-14 left-0 right-0 flex justify-center px-6 text-center">
        <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-medium tracking-[0.14em] uppercase drop-shadow-md">
          WEAR WHAT&apos;S{' '}
          <span className="italic font-semibold text-orange-500">
            NEXT
          </span>
        </h2>
      </div>
    </div>
  )
}

export default Left