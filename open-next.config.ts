// default open-next.config.ts file created by @opennextjs/cloudflare
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

export default {
	...defineCloudflareConfig({
		incrementalCache: r2IncrementalCache,
	}),
	// Use Next.js directly so `npm run build` can run the OpenNext build
	// without recursively calling itself.
	buildCommand: "npx next build",
};
