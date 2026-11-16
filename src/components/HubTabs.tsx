import { Link } from "@tanstack/react-router";

export function HubTabs({
  to,
  active,
  items,
  label,
}: {
  to: "/practice" | "/dashboard" | "/learn";
  active: string;
  items: readonly { value: string; label: string }[];
  label: string;
}) {
  return (
    <nav aria-label={label} className="lab-hub-navigation">
      {items.map((item) => (
        <Link
          key={item.value}
          to={to}
          search={{ view: item.value }}
          aria-current={active === item.value ? "page" : undefined}
          className={active === item.value ? "is-active" : ""}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
