import { editorialPage } from "@/lib/editorial";

export const dynamic = "force-static";

export function GET() {
  return editorialPage("references");
}
