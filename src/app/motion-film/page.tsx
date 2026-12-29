import { redirect } from "next/navigation";

/** Motion & Film now lives on the Work page Campaigns & Film tab. */
export default function MotionFilmPage() {
  redirect("/projects?category=campaigns");
}
