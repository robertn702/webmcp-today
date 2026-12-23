import { revalidatePath } from "next/cache";

/**
 * Refresh the cached registry pages after a write, so a publish shows up at
 * once instead of after the hourly revalidate. Public API reads stay on their
 * CDN window (see withPublicCache).
 */
export function revalidateRegistryPages(): void {
  revalidatePath("/");
  revalidatePath("/packages");
  revalidatePath("/sitemap.xml");
}
