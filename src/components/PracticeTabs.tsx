import { Link, useRouterState } from "@tanstack/react-router";

/** The Practice section as one place: Today, English, Math, Vocab and Question bank. */
export function PracticeTabs() {
  const { pathname, search } = useRouterState({ select: (s) => s.location });
  const bank = pathname === "/practice" && search.view === "bank";
  const today = pathname === "/practice" && !bank;
  const cls = (on: boolean) => (on ? "is-active" : "");
  const cur = (on: boolean) => (on ? ("page" as const) : undefined);
  return (
    <nav aria-label="Practice options" className="lab-hub-navigation mb-6">
      <Link to="/practice" search={{}} aria-current={cur(today)} className={cls(today)}>
        Today
      </Link>
      <Link
        to="/english"
        search={{}}
        aria-current={cur(pathname === "/english")}
        className={cls(pathname === "/english")}
      >
        English
      </Link>
      <Link
        to="/math"
        search={{}}
        aria-current={cur(pathname === "/math")}
        className={cls(pathname === "/math")}
      >
        Math
      </Link>
      <Link
        to="/vocab"
        aria-current={cur(pathname === "/vocab")}
        className={cls(pathname === "/vocab")}
      >
        Vocab
      </Link>
      <Link to="/practice" search={{ view: "bank" }} aria-current={cur(bank)} className={cls(bank)}>
        Question bank
      </Link>
    </nav>
  );
}
