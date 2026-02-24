export function Topbar() {
  return (
    <header
      className="sticky top-0 z-50 w-full text-center font-serif"
      style={{
        backgroundColor: "#6C1731",
        borderTop: "1px solid #DDD1D4",
        boxShadow: "0 2px 0 rgba(0,0,0,0.15)",
      }}
    >
      <div className="mx-auto flex flex-col items-center justify-center gap-0.5 py-3 sm:py-4">
        <span
          className="text-xl font-semibold uppercase tracking-[0.35em] sm:text-2xl"
          style={{ color: "#BB956B" }}
        >
          ZEYNORA
        </span>
        <span
          className="text-[10px] font-normal uppercase tracking-[0.5em] sm:text-xs"
          style={{ color: "#BB956B" }}
        >
          ATELIER • COUTURE • HERITAGE
        </span>
      </div>
    </header>
  );
}
