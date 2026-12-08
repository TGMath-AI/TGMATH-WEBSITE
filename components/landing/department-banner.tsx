export function DepartmentBanner() {
  return (
    <div className="relative w-full bg-background border-b border-foreground/10">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-12 py-2 sm:py-3 lg:py-4">
        <div className="grid grid-cols-3 items-center gap-2 sm:gap-6">
          {/* Left: Department of Planning */}
          <div className="justify-self-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/planning-color.png"
              alt="Department of Planning, Government of Telangana"
              className="h-5 sm:h-8 lg:h-10 w-auto shrink-0"
            />
          </div>

          {/* Center: TG MATH (Enhanced) */}
          <div className="justify-self-center inline-flex flex-col items-center gap-0.5 sm:gap-1 shrink-0 w-fit">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/tg-math-blue.png"
              alt="TG MATH"
              className="h-6 sm:h-9 lg:h-11 w-auto opacity-95 hover:opacity-100 transition-opacity"
            />
            <span
              style={{ fontFamily: "Helvetica, Arial, sans-serif" }}
              className="w-full text-center leading-none text-[7px] sm:text-[10px] lg:text-[12px] tracking-[0.05em] sm:tracking-[0.07em] lg:tracking-[0.08em] text-muted-foreground uppercase whitespace-nowrap"
            >
              AI Centre of Excellence
            </span>
          </div>

          {/* Right: DST */}
          <div className="justify-self-end">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/dst-white.png"
              alt="Department of Science & Technology, Government of India"
              className="h-5 sm:h-8 lg:h-10 w-auto shrink-0 invert opacity-75 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
