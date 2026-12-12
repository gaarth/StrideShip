export function RouteSkeleton({ kind }: { kind: "solutions" | "desk" | "demo" }) {
  return (
    <main className="route-page" aria-busy="true" aria-label={`Loading ${kind === "demo" ? "demo booking" : "solutions"}`}>
      <div className={`wrap route-skeleton route-skeleton--${kind}`} aria-hidden="true">
        <div className="route-skeleton-copy">
          <span /><span /><span />
          {kind === "demo" && <><span /><span /><span /><span /></>}
          <span />
        </div>
        {kind === "solutions" ? (
          <div className="route-skeleton-cards"><span /><span /><span /></div>
        ) : (
          <span className="route-skeleton-image" />
        )}
      </div>
    </main>
  );
}
