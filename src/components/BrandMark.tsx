/** The Preplira logo mark, drawn in its own colours for the light and the dark theme. */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <>
      <img src="/preplira-logo.png" alt="" className={`${className} dark:hidden`} />
      <img src="/preplira-logo-dark.png" alt="" className={`${className} hidden dark:block`} />
    </>
  );
}
