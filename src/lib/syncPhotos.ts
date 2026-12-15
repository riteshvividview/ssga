import { existsSync } from "node:fs";
import { join } from "node:path";
import { SYNC_SLOTS, type SyncPhotos, type SyncSlot } from "@/constants/syncWithNature";

/** Server only: which optional photographs have been supplied (checked on each request in dev). */
export const suppliedSyncPhotos = (): SyncPhotos =>
  Object.fromEntries(
    (Object.keys(SYNC_SLOTS) as SyncSlot[]).filter((k) => existsSync(join(process.cwd(), "public/images/sync-with-nature", SYNC_SLOTS[k].file))).map((k) => [k, true]),
  );
