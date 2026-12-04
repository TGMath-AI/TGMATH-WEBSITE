export function DepartmentBanner() {
  return (
    <div className="relative w-full bg-background border-b border-foreground/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-3 lg:py-4">
        <div className="flex items-center justify-between gap-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/dst-white.png"
            alt="Department of Science & Technology, Government of India"
            className="h-9 lg:h-12 w-auto invert opacity-75 hover:opacity-100 transition-opacity"
          />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/planning-black.png"
            alt="Department of Planning, Government of Telangana"
            className="h-10 lg:h-14 w-auto opacity-90 hover:opacity-100 transition-opacity"
          />

          <div className="flex flex-col items-center gap-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/tg-math-blue.png"
              alt="TG MATH"
              className="h-6 lg:h-8 w-auto opacity-90 hover:opacity-100 transition-opacity"
            />
            <span className="font-mono text-[9px] lg:text-[10px] tracking-[0.2em] text-muted-foreground uppercase whitespace-nowrap">
              AI Centre of Excellence
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
