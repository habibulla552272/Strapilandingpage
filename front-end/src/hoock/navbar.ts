// lib/navbar.ts (SERVER)
import { getNav } from "@/app/api"

export async function getNavbarData() {
  const data = await getNav()
  return Array.isArray(data) ? data[0] : data
}
