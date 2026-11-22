import { useQuery } from "@tanstack/react-query";
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import type {
  AvatarColor,
  StoreKind,
  StoreReceipt,
  StoreRewardAction,
  StoreStatus,
} from "@/lib/credit-store";

export const creditStoreKey = (userId?: string) => ["credit-store", userId] as const;
const db = supabase as unknown as SupabaseClient;

export function useCreditStore(userId?: string, refetchInterval: number | false = false) {
  return useQuery({
    queryKey: creditStoreKey(userId),
    enabled: Boolean(userId),
    retry: false,
    staleTime: 10_000,
    refetchInterval,
    queryFn: async () => {
      const { data, error } = await db.rpc("credit_store_status");
      if (error) throw error;
      return data as StoreStatus;
    },
  });
}

export async function drawStoreReward(kind: StoreKind, requestId: string) {
  const { data, error } = await db.rpc("draw_credit_store", {
    _kind: kind,
    _request_id: requestId,
  });
  if (error) throw error;
  return data as StoreReceipt & { status: StoreStatus };
}

export async function resolveStoreReward(id: string, action: StoreRewardAction) {
  const { data, error } = await db.rpc("resolve_credit_store_duplicate", {
    _request_id: id,
    _action: action,
  });
  if (error) throw error;
  return data as StoreStatus;
}

export async function saveStoreAvatarColor(color: AvatarColor) {
  const { error } = await db.rpc("set_credit_store_avatar_color", { _color: color });
  if (error) throw error;
}
