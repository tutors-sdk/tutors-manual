import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLinksValidator from "starlight-links-validator";
import starlightLlmsTxt from "starlight-llms-txt";

export default defineConfig({
  // Placeholder: change this to the real address before publishing.
  site: "http://localhost:4321",
  integrations: [
    starlight({
      title: "Tutors Reference Manual",
      description: "Reference documentation for authors of Tutors courses.",
      logo: { src: "./src/assets/tutors.png", alt: "" },
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/tutors-sdk" }],
      favicon: "/favicon.png",
      customCss: ["./src/styles.css"],
      // Code block settings are in ec.config.mjs.
      plugins: [
        starlightLinksValidator(),
        starlightLlmsTxt({ projectName: "Tutors Reference Manual" })
      ],
      sidebar: [
        { label: "Home", link: "/" },
        {
          label: "Course structure",
          items: ["structure/course-folder", "structure/topics-and-units", "structure/cards", "structure/ordering"]
        },
        {
          label: "Learning resources",
          items: [
            "resources/overview", "resources/talk", "resources/note", "resources/lab", "resources/tutorial",
            "resources/notebook", "resources/quiz", "resources/whiteboard", "resources/links", "resources/archive",
            "resources/podcast", "resources/panels", "resources/video"
          ]
        },
        {
          label: "Writing content",
          items: ["writing/markdown", "writing/code-blocks", "writing/latex", "writing/mermaid", "writing/embedded-media"]
        },
        {
          label: "Configuration",
          items: ["configuration/properties", "configuration/calendar", "configuration/enrollment"]
        },
        {
          label: "Commands",
          items: [
            "commands/overview", "commands/create", "commands/import", "commands/validate", "commands/build",
            "commands/rewire"
          ]
        },
        {
          label: "Publishing",
          items: ["publishing/netlify", "publishing/vercel", "publishing/tutors-lite", "publishing/github-pages"]
        },
        {
          label: "Running a course",
          items: ["teaching/access", "teaching/educators", "teaching/tutors-time", "teaching/student-view"]
        },
        "troubleshooting",
        "whats-new",
        {
          label: "Tutors Studio",
          link: "/experimental/tutors-studio/",
          badge: { text: "Experimental", variant: "caution" }
        }
      ]
    })
  ]
});
