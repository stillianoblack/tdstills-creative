import { redirect } from "next/navigation";

/** Temporary route — the fashion portfolio now lives at /fashion. */
export default function ArtDirectionRedirectPage() {
  redirect("/fashion");
}
