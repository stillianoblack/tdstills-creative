import { redirect } from "next/navigation";

/** Legacy Films route — Film now lives on the Work page Campaigns & Film tab. */
export default function FilmRedirectPage() {
  redirect("/projects?category=campaigns");
}
