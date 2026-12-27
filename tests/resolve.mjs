// Lets Node run the site's TypeScript as it stands: "@/lib/x" and "./x" find their files.
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = pathToFileURL(fileURLToPath(new URL("..", import.meta.url)));
registerHooks({
  resolve(to, context, next) {
    const url = to.startsWith("@/")
      ? new URL(to.slice(2), root)
      : /^\.\.?\//.test(to)
        ? new URL(to, context.parentURL)
        : null;
    const file = url && [".ts", ".tsx"].map((x) => new URL(url.href + x)).find((f) => existsSync(f));
    return next(file ? file.href : to, context);
  },
});
