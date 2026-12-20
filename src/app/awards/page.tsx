import { permanentRedirect } from "next/navigation";

export default function AwardsPage() {
  permanentRedirect("/about#awards");
}
