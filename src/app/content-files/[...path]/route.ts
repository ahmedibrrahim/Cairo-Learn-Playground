import fs from "node:fs";
import path from "node:path";
import { IMAGE_EXTENSIONS, listAllProjectRefs, listImages, listKits, listSetupImages } from "@/lib/content/loadContent";
import { projectDir, setupDir } from "@/lib/content/paths";

// Serves lesson pictures from content/, at
//   /content-files/<kit>/<pathway>/<project>/images/<file>   a mission's pictures
//   /content-files/<kit>/setup/images/<file>                 "Before you start" pictures
// Only image files inside an images/ folder can be reached; anything else
// (lesson text, quiz answers, other folders) gets "404 Not found".

const CONTENT_TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
};

// A safe file or folder name: letters, numbers, dots, dashes, underscores.
const SAFE_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

// Build every existing picture ahead of time.
export function generateStaticParams() {
  const missionImages = listAllProjectRefs().flatMap((ref) =>
    listImages(ref).map((file) => ({
      path: [ref.kitId, ref.pathwayId, ref.projectId, "images", file],
    })),
  );
  const setupImages = listKits().flatMap((kitId) =>
    listSetupImages(kitId).map((file) => ({ path: [kitId, "setup", "images", file] })),
  );
  return [...missionImages, ...setupImages];
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/content-files/[...path]">,
) {
  const segments = (await params).path;
  const isSetup = segments.length === 4 && segments[1] === "setup";
  const [folder, file] = segments.slice(-2);
  const extension = path.extname(file ?? "").toLowerCase();

  const allowed =
    (isSetup || segments.length === 5) &&
    folder === "images" &&
    segments.every((segment) => SAFE_NAME.test(segment) && !segment.includes("..")) &&
    IMAGE_EXTENSIONS.includes(extension);
  if (!allowed) return new Response("Not found", { status: 404 });

  const [kitId, pathwayId, projectId] = segments;
  const owner = isSetup ? setupDir(kitId) : projectDir(kitId, pathwayId, projectId);
  const filePath = path.join(owner, "images", file);
  if (!fs.existsSync(filePath)) return new Response("Not found", { status: 404 });

  return new Response(fs.readFileSync(filePath), {
    headers: {
      "Content-Type": CONTENT_TYPES[extension],
      "Cache-Control": "public, max-age=3600",
    },
  });
}
