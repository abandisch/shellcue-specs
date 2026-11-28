const formatArg: Fig.Arg = {
  name: "format",
  default: "plain",
  suggestions: [
    { name: "plain", description: "Outputs the results as markdown" },
    { name: "json", description: "Outputs the results as JSON" },
    {
      name: "json-pretty",
      description: "Outputs the results as pretty print JSON",
    },
  ],
};

const silentOption: Fig.Option = {
  name: ["-s", "--silent"],
  description: "Suppress status messages",
};

const integrationSubcommands: Fig.Subcommand[] = [
  {
    name: "dotfiles",
    description: "Shell integrations in your dotfiles",
    args: {
      name: "shell",
      description: "Only install the integrations for a single shell",
      isOptional: true,
      suggestions: [{ name: "zsh", description: "Zsh shell" }],
    },
  },
  { name: "input-method", description: "Input method" },
  { name: "autostart-entry", description: "Autostart entry" },
  { name: "gnome-shell-extension", description: "GNOME Shell extension" },
  { name: "all" },
];

const bundlePathArg: Fig.Arg = {
  name: "bundle_path",
  description: "Path to the input method bundle",
  isOptional: true,
};

const completionSpec: Fig.Spec = {
  name: "shellcue",
  description: "ShellCue: terminal autocomplete",
  subcommands: [
    {
      name: "settings",
      description: "Customize appearance & behavior",
      subcommands: [{ name: "open", description: "Open the settings file" }],
      options: [
        {
          name: ["-d", "--delete"],
          description: "Delete a key (No value needed)",
        },
        {
          name: ["-f", "--format"],
          description: "Format of the output",
          args: formatArg,
        },
      ],
      args: [
        { name: "key", description: "key", isOptional: true },
        { name: "value", description: "value", isOptional: true },
      ],
    },
    {
      name: "setup",
      description: "Setup cli components",
      options: [
        {
          name: "--dotfiles",
          description: "Install only the shell integrations",
        },
        {
          name: "--input-method",
          description: "Prompt input method installation",
        },
        {
          name: "--no-confirm",
          description: "Don't confirm automatic installation.",
        },
        { name: "--force", description: "Force installation of shellcue" },
        { name: "--global", description: "Install shellcue globally" },
      ],
    },
    { name: "update", description: "Not available yet" },
    {
      name: "diagnostic",
      description: "Run diagnostic tests",
      options: [
        {
          name: ["-f", "--format"],
          description: "The format of the output",
          args: formatArg,
        },
        { name: "--force", description: "Force limited diagnostic output" },
      ],
    },
    {
      name: "init",
      description: "Generate the dotfiles for the given shell",
      options: [
        {
          name: "--rcfile",
          description: "Name of the rc file being initialized",
          args: { name: "rcfile" },
        },
      ],
      args: [
        {
          name: "shell",
          description: "The shell to generate the dotfiles for",
          suggestions: [{ name: "zsh", description: "Zsh shell" }],
        },
        {
          name: "when",
          description: "When to generate the dotfiles for",
          suggestions: ["pre", "post"],
        },
      ],
    },
    {
      name: "theme",
      description: "Get or set theme",
      options: [
        {
          name: "--list",
          description: "List available themes",
          exclusiveOn: ["--folder"],
        },
        {
          name: "--folder",
          description: "Print the themes folder path",
          exclusiveOn: ["--list"],
        },
      ],
      args: {
        name: "theme",
        description: "Theme to switch to",
        isOptional: true,
        suggestions: ["dark", "light", "system"],
      },
    },
    {
      name: "doctor",
      description: "Fix and diagnose common issues",
      options: [
        {
          name: ["-a", "--all"],
          description: "Run all doctor tests, with no fixes",
        },
        { name: ["-s", "--strict"], description: "Error on warnings" },
      ],
    },
    { name: "launch", description: "Launch the desktop app" },
    { name: "quit", description: "Quit the desktop app" },
    { name: "restart", description: "Restart the desktop app" },
    {
      name: "integrations",
      description: "Manage system integrations",
      requiresSubcommand: true,
      subcommands: [
        {
          name: "install",
          description: "Install an integration",
          requiresSubcommand: true,
          subcommands: integrationSubcommands,
          options: [silentOption],
        },
        {
          name: "uninstall",
          description: "Uninstall an integration",
          requiresSubcommand: true,
          subcommands: integrationSubcommands,
          options: [silentOption],
        },
        {
          name: "reinstall",
          description: "Uninstall then install an integration",
          requiresSubcommand: true,
          subcommands: integrationSubcommands,
          options: [silentOption],
        },
        {
          name: "status",
          description: "Show whether an integration is installed",
          requiresSubcommand: true,
          subcommands: integrationSubcommands,
          options: [
            {
              name: ["-f", "--format"],
              description: "Format of the output",
              args: formatArg,
            },
          ],
        },
      ],
    },
    {
      name: "debug",
      description: "Debug the app",
      requiresSubcommand: true,
      subcommands: [
        { name: "app", description: "Debug the app" },
        {
          name: "build",
          description: "Switch to another branch of a ShellCue web app",
          args: [
            { name: "app", suggestions: ["autocomplete"] },
            {
              name: "build",
              isOptional: true,
              suggestions: ["production", "beta"],
            },
          ],
        },
        {
          name: "autocomplete-window",
          description: "Toggle/set autocomplete window debug mode",
          args: { name: "mode", isOptional: true, suggestions: ["on", "off"] },
        },
        {
          name: "logs",
          description: "Show debug logs",
          options: [
            {
              name: "--level",
              description:
                "Log level for the desktop app, set when its logs are followed",
              args: { name: "level" },
            },
          ],
          args: {
            name: "files",
            description: "Log file names to follow, without .log",
            isOptional: true,
            isVariadic: true,
          },
        },
        {
          name: "input-method",
          description: "Input method debugger (macOS only)",
          subcommands: [
            {
              name: "install",
              description: "Install the input method",
              args: bundlePathArg,
            },
            {
              name: "uninstall",
              description: "Uninstall the input method",
              args: bundlePathArg,
            },
            { name: "list", description: "List input sources" },
            {
              name: "status",
              description: "Show input method status",
              args: bundlePathArg,
            },
            {
              name: "source",
              description: "Apply an action to a bundle's input sources",
              args: [
                { name: "bundle_identifier" },
                {
                  name: "action",
                  suggestions: ["enable", "disable", "select", "deselect"],
                },
              ],
            },
          ],
        },
        { name: "prompt-accessibility", description: "Prompt accessibility" },
        { name: "sample", description: "Sample desktop process" },
        {
          name: "verify-codesign",
          description: "Debug application codesigning (macOS only)",
        },
        {
          name: "accessibility",
          description: "Accessibility",
          args: {
            name: "action",
            isOptional: true,
            suggestions: ["refresh", "reset", "prompt", "open", "status"],
          },
        },
        { name: "key-tester", description: "Key Tester" },
        {
          name: "diagnostics",
          description: "Watches diagnostics",
          options: [
            {
              name: "--watch",
              description: "Refresh the output until interrupted",
            },
            {
              name: "--rate",
              description: "Seconds between refreshes",
              dependsOn: ["--watch"],
              args: { name: "rate", default: "0.25" },
            },
          ],
        },
        {
          name: "shell",
          description:
            "Disables sourcing of user shell config and instead uses a minimal shell config",
        },
        {
          name: "fix-permissions",
          description:
            "Update the shell config permissions to have the correct owner and access rights",
        },
      ],
    },
  ],
  options: [
    {
      name: ["-v", "--verbose"],
      description: "Increase logging verbosity",
      isRepeatable: true,
      isPersistent: true,
    },
    {
      name: ["-h", "--help"],
      description: "Print help",
      isPersistent: true,
    },
    { name: ["-V", "--version"], description: "Print version" },
    { name: "--help-all", description: "Print help for all subcommands" },
  ],
};

export default completionSpec;
