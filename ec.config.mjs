import { defineEcConfig, pluginTextMarkers } from "@astrojs/starlight/expressive-code";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import { pluginTutorsMarks } from "./src/plugins/tutors-marks.mjs";

export default defineEcConfig({
  // Off here and added back below, so that pluginTutorsMarks runs before it.
  textMarkers: false,
  plugins: [pluginTutorsMarks(), pluginTextMarkers(), pluginLineNumbers()],
  defaultProps: { showLineNumbers: false }
});
