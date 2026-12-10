#!/usr/bin/env node

import { createApp, DownloadError } from "./create-app";
import { isFolderEmpty } from "./helpers/is-folder-empty";
import { validateNpmName } from "./helpers/validate-pkg";
import packageJson from "./package.json";

import fs from "fs";
import path from "path";
import prompts from "prompts";
import checkForUpdate from "update-check";
import { parseArgs, styleText } from "util";

const handleSigTerm = () => process.exit(0);

process.on("SIGINT", handleSigTerm);
process.on("SIGTERM", handleSigTerm);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const onPromptState = (state: any) => {
  if (state.aborted) {
    // If we don't re-enable the terminal cursor before exiting
    // the program, the cursor will remain hidden
    process.stdout.write("\x1B[?25h");
    process.stdout.write("\n");
    process.exit(1);
  }
};

const programName = packageJson.name;

const helpText = `Usage: ${programName} ${styleText("green", "<project-directory>")} [options]

Options:
  -V, --version                        output the version number
  -t, --template [name]|[github-url]

    An template to bootstrap the app with. You can use an template name
    from the Create 206 repo or a GitHub URL. The URL can use
    any branch and/or subdirectory

  --template-path <path-to-template>

    In a rare case, your GitHub URL might contain a branch name with
    a slash (e.g. bug/fix-1) and the path to the template (e.g. foo/bar).
    In this case, you must specify the path to the template separately:
    --template-path foo/bar

  --branch <branch>                    Specify a branch other than the repo's main branch to download a
                                       template from. This is useful for downloading testing a template
                                       that is not yet merged into the main branch. (default: "main")
  -h, --help                           display help for command
`;

const { values: options, positionals } = parseArgs({
  args: process.argv.slice(2),
  options: {
    template: { type: "string", short: "t" },
    "template-path": { type: "string" },
    branch: { type: "string", default: "main" },
    version: { type: "boolean", short: "V" },
    help: { type: "boolean", short: "h" },
  },
  allowPositionals: true,
  strict: false,
});

if (options.help) {
  console.log(helpText);
  process.exit(0);
}

if (options.version) {
  console.log(packageJson.version);
  process.exit(0);
}

let projectPath: string = typeof positionals[0] === "string" ? positionals[0] : "";

async function run(): Promise<void> {
  projectPath = projectPath.trim();

  if (!projectPath) {
    const res = await prompts({
      onState: onPromptState,
      type: "text",
      name: "path",
      message: "What is your project named?",
      initial: "my-app",
      validate: name => {
        const validation = validateNpmName(path.basename(path.resolve(name)));
        if (validation.valid) {
          return true;
        }
        return "Invalid project name: " + validation.problems![0];
      },
    });

    if (typeof res.path === "string") {
      projectPath = res.path.trim();
    }
  }

  if (!projectPath) {
    console.log(
      "\nPlease specify the project directory:\n" +
        `  ${styleText("cyan", programName)} ${styleText("green", "<project-directory>")}\n` +
        "For example:\n" +
        `  ${styleText("cyan", programName)} ${styleText("green", "my-next-app")}\n\n` +
        `Run ${styleText("cyan", `${programName} --help`)} to see all options.`,
    );
    process.exit(1);
  }

  const resolvedProjectPath = path.resolve(projectPath);
  const projectName = path.basename(resolvedProjectPath);

  const { valid, problems } = validateNpmName(projectName);
  if (!valid) {
    console.error(
      `Could not create a project called ${styleText(
        "red",
        `"${projectName}"`,
      )} because of npm naming restrictions:`,
    );

    problems!.forEach(p => console.error(`    ${styleText(["red", "bold"], "*")} ${p}`));
    process.exit(1);
  }

  /**
   * Verify the project dir is empty or doesn't exist
   */
  const root = path.resolve(resolvedProjectPath);
  const appName = path.basename(root);
  const folderExists = fs.existsSync(root);

  if (folderExists && !isFolderEmpty(root, appName)) {
    process.exit(1);
  }

  let template = typeof options.template === "string" && options.template.trim();
  /**
   * If the user does not provide the necessary flags, prompt them for which
   * template to use.
   */
  if (!template) {
    const { template: selectedTemplate } = await prompts({
      type: "select",
      name: "template",
      message: "Select a template",
      choices: [
        {
          title: "Default (Pages)",
          value: "default-pages",
        },
        {
          title: "Default (App)",
          value: "default-app",
        },
        {
          title: "Sanity + Next.js (Pages)",
          value: "sanity-pages",
        },
      ],
    });

    template = selectedTemplate;
  }

  try {
    await createApp({
      appPath: resolvedProjectPath,
      example: template ? template : undefined,
      examplePath:
        typeof options["template-path"] === "string" ? options["template-path"] : undefined,
      options: {
        customBranch: typeof options.branch === "string" ? options.branch : "main",
      },
    });
  } catch (reason) {
    if (!(reason instanceof DownloadError)) {
      throw reason;
    }

    throw reason;
  }
}

const update = checkForUpdate(packageJson).catch(() => null);

async function notifyUpdate(): Promise<void> {
  try {
    const res = await update;
    if (res?.latest) {
      const updateMessage = "pnpm add -g create-206-app";

      console.log(
        styleText(["yellow", "bold"], "A new version of `create-206-app` is available!") +
          "\n" +
          "You can update by running: " +
          styleText("cyan", updateMessage) +
          "\n",
      );
    }
    process.exit();
  } catch {
    // ignore error
  }
}

run()
  .then(notifyUpdate)
  .catch(async reason => {
    console.log();
    console.log("Aborting installation.");
    if (reason.command) {
      console.log(`  ${styleText("cyan", reason.command)} has failed.`);
    } else {
      console.log(styleText("red", "Unexpected error. Please report it as a bug:") + "\n", reason);
    }
    console.log();

    await notifyUpdate();

    process.exit(1);
  });
