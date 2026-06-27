export function FloatingShapes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-primary/20 blur-[120px] animate-float-slow" />
      <div className="absolute right-[-10%] top-1/3 h-96 w-96 rounded-full bg-primary-glow/25 blur-[140px] animate-float" />
      <div className="absolute left-1/3 bottom-0 h-72 w-72 rounded-full bg-primary/15 blur-[120px] animate-float-slow" />
    </div>
  );
}
