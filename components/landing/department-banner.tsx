export function DepartmentBanner() {
  return (
    <div className="relative w-full bg-background border-b border-foreground/10">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-12 py-2 sm:py-3 lg:py-4">
        <div className="flex items-center justify-between gap-2 sm:gap-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/dst-white.png"
            alt="Department of Science & Technology, Government of India"
            className="h-6 sm:h-9 lg:h-12 w-auto shrink-0 invert opacity-75 hover:opacity-100 transition-opacity"
          />

          <div className="inline-flex flex-col items-center gap-0.5 sm:gap-1 shrink-0 w-fit">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/tg-math-blue.png"
              alt="TG MATH"
              className="h-4 sm:h-6 lg:h-8 w-auto opacity-90 hover:opacity-100 transition-opacity"
            />
            <span
              style={{ fontFamily: "Helvetica, Arial, sans-serif" }}
              className="w-full text-center leading-none text-[5px] sm:text-[7px] lg:text-[9px] tracking-[0.04em] sm:tracking-[0.06em] lg:tracking-[0.07em] text-muted-foreground uppercase whitespace-nowrap"
            >
              AI Centre of Excellence
            </span>
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/planning-color.png"
            alt="Department of Planning, Government of Telangana"
            className="h-7 sm:h-10 lg:h-14 w-auto shrink-0"
          />
        </div>
      </div>
    </div>
  );
}
