/** Logo temporaire : remplacer le contenu de ce composant par le logo définitif. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className={`grid h-10 w-10 place-items-center rounded-md font-display text-sm font-bold ${light ? "bg-white text-violet" : "bg-violet text-white"}`}>OSP</span>
      <span className={`font-display text-base font-semibold leading-tight ${light ? "text-white" : "text-violet"}`}>ODIA SERVICES PLUS</span>
    </span>
  );
}
