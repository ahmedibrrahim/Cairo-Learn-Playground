import fs from "node:fs";
import path from "node:path";
import { IMAGE_EXTENSIONS, listExistingProjects, listImages, listPathways } from "@/lib/content/loadContent";
import { projectDir } from "@/lib/content/paths";

// Serves lesson pictures from content/, at
//   /content-files/<kit>/<pathway>/<project>/images/<file>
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
  return listPathways().flatMap(({ kitId, pathwayId }) =>
    listExistingProjects(pathwayId).flatMap((projectId) =>
      listImages({ kitId, pathwayId, projectId }).map((file) => ({
        path: [kitId, pathwayId, projectId, "images", file],
      })),
    ),
  );
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/content-files/[...path]">,
) {
  const segments = (await params).path;
  const [kitId, pathwayId, projectId, folder, file] = segments;
  const extension = path.extname(file ?? "").toLowerCase();

  const allowed =
    segments.length === 5 &&
    folder === "images" &&
    segments.every((segment) => SAFE_NAME.test(segment) && !segment.includes("..")) &&
    IMAGE_EXTENSIONS.includes(extension);
  if (!allowed) return new Response("Not found", { status: 404 });

  const filePath = path.join(projectDir(kitId, pathwayId, projectId), "images", file);
  if (!fs.existsSync(filePath)) return new Response("Not found", { status: 404 });

  return new Response(fs.readFileSync(filePath), {
    headers: {
      "Content-Type": CONTENT_TYPES[extension],
      "Cache-Control": "public, max-age=3600",
    },
  });
}
