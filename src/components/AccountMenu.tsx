import { CreditToken } from "@/components/CreditToken";
import { useCreditStore } from "@/hooks/use-credit-store";
import { LoginStreak } from "@/components/LoginStreak";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useAccountRole } from "@/hooks/use-account-role";
import { supabase } from "@/integrations/supabase/client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function AccountMenu({ returnTo }: { returnTo: string }) {
  const { user, loading } = useAuth();
  const { role } = useAccountRole(user);
  const wallet = useCreditStore(role === "student" ? user?.id : undefined, 30_000).data;
  const formattedBalance = wallet?.creatorMode ? "∞" : wallet?.balance.toLocaleString("en-US");
  const balanceLabel = wallet?.creatorMode
    ? "Unlimited test credits"
    : `${formattedBalance} credits available`;
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  if (!user)
    return (
      <span className="flex items-center gap-1.5">
        <Link
          to="/auth"
          search={{ returnTo }}
          className="lab-login-link"
          aria-disabled={loading || undefined}
        >
          Log in
        </Link>
        <Link
          to="/auth"
          search={{ returnTo, mode: "signup" }}
          className="lab-account-link"
          aria-disabled={loading || undefined}
        >
          Sign up
        </Link>
      </span>
    );
  const name =
    typeof user.user_metadata?.["username"] === "string"
      ? user.user_metadata["username"]
      : typeof user.user_metadata?.["full_name"] === "string"
        ? user.user_metadata["full_name"]
        : (user.email ?? "Your account");
  const signOut = async () => {
    setBusy(true);
    setError("");
    try {
      const result = await supabase.auth.signOut();
      if (result.error) {
        setError("Could not sign out. Try again.");
        return;
      }
      void navigate({ to: "/" });
    } catch {
      setError("Could not sign out. Try again.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="relative flex items-center gap-1.5 sm:gap-2">
      {role === "student" && user.id && <LoginStreak userId={user.id} />}
      {formattedBalance !== undefined && (
        <Link
          to="/credit-store"
          className="lab-credit-balance"
          aria-label={`${balanceLabel}. Open Credit Store`}
          title={balanceLabel}
        >
          <CreditToken className="size-5 shrink-0" />
          <span>{formattedBalance}</span>
        </Link>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="lab-account-link" aria-label="My account" disabled={busy}>
            {busy ? "Signing out…" : "Account"}
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56 border-line bg-paper p-2">
          <DropdownMenuLabel className="truncate text-xs">{name}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {role === "teacher" && (
            <DropdownMenuItem asChild>
              <Link to="/teacher">Teachers Hub</Link>
            </DropdownMenuItem>
          )}
          {role === "student" && (
            <DropdownMenuItem asChild>
              <Link to="/student">Student Hub</Link>
            </DropdownMenuItem>
          )}
          <DropdownMenuItem asChild>
            <Link to="/dashboard">My dashboard</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/pro">Membership & billing</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/settings">Settings</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            disabled={busy}
            onSelect={() => {
              void signOut();
            }}
          >
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {error && (
        <p
          role="alert"
          className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-line bg-paper p-3 text-xs shadow-sm"
        >
          {error}
        </p>
      )}
    </div>
  );
}
