import {
  EMAIL,
  GITHUB_URL,
  HOME_PROJECTS,
  LINKEDIN_URL,
  PHONE,
  TERMINAL_RESPONSES,
} from "@/data"

/** What a command is allowed to do to the page around the terminal. */
export interface TerminalActions {
  navigate: (href: string) => void
  openUrl: (url: string) => void
  copy: (text: string) => Promise<void>
  setTheme: (theme: string) => void
  theme: string | undefined
  clear: () => void
  close: () => void
}

type Output = string[] | void

interface TerminalCommand {
  description: string
  /** Values offered by Tab completion for the command's argument */
  args?: string[]
  /** Hidden commands still work, but aren't listed in help or Tab completion */
  hidden?: boolean
  run: (
    arg: string | undefined,
    actions: TerminalActions,
  ) => Output | Promise<Output>
}

const PAGES: Record<string, string> = {
  home: "/",
  projects: "/#projects",
  skills: "/skills",
  resume: "/resume",
  contact: "/contact",
}

const PROFILES: Record<string, string> = {
  github: GITHUB_URL,
  linkedin: LINKEDIN_URL,
}

const PROJECT_SLUGS = HOME_PROJECTS.map((project) => project.slug)

const displayUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")

const usage = (command: string, options: string[]) => [
  `usage: ${command} <${options.join(" | ")}>`,
]

function goTo(href: string, actions: TerminalActions) {
  actions.navigate(href)
  actions.close()
}

const COMMANDS: Record<string, TerminalCommand> = {
  help: {
    description: "list available commands",
    run: () => [
      ...Object.entries(COMMANDS)
        .filter(([, command]) => !command.hidden)
        .map(([name, command]) => `  ${name.padEnd(12)}${command.description}`),
      "",
      "Tab completes · ↑/↓ browses history · Ctrl/⌘+K toggles the terminal",
    ],
  },
  about: {
    description: "who I am",
    run: () => TERMINAL_RESPONSES.about.split("\n"),
  },
  skills: {
    description: "what I work with",
    run: () => TERMINAL_RESPONSES.skills.split("\n"),
  },
  experience: {
    description: "where I've worked",
    run: () => TERMINAL_RESPONSES.experience.split("\n"),
  },
  projects: {
    description: "things I've built",
    run: () => [
      ...HOME_PROJECTS.map(
        (project) =>
          `  ${project.slug.padEnd(18)}${project.title}${project.status === "coming-soon" ? " · Coming Soon" : ""}`,
      ),
      "",
      "Open one with: project <name>",
    ],
  },
  project: {
    description: "open a project case study",
    args: PROJECT_SLUGS,
    run: (slug, actions) => {
      if (!slug || !PROJECT_SLUGS.includes(slug))
        return usage("project", PROJECT_SLUGS)
      goTo(`/projects/${slug}`, actions)
    },
  },
  goto: {
    description: "go to a page",
    args: Object.keys(PAGES),
    run: (page, actions) => {
      if (!page || !Object.hasOwn(PAGES, page))
        return usage("goto", Object.keys(PAGES))
      goTo(PAGES[page], actions)
    },
  },
  contact: {
    description: "how to reach me",
    run: () => [
      EMAIL,
      PHONE,
      displayUrl(GITHUB_URL),
      displayUrl(LINKEDIN_URL),
      "",
      "Try: email · open github",
    ],
  },
  email: {
    description: "copy my email address",
    run: async (_, actions) => {
      try {
        await actions.copy(EMAIL)
        return [`Copied ${EMAIL} to your clipboard`]
      } catch {
        return [`Couldn't copy it — my email is ${EMAIL}`]
      }
    },
  },
  open: {
    description: "open my GitHub or LinkedIn",
    args: Object.keys(PROFILES),
    run: (profile, actions) => {
      if (!profile || !Object.hasOwn(PROFILES, profile))
        return usage("open", Object.keys(PROFILES))
      actions.openUrl(PROFILES[profile])
      return [`Opening ${displayUrl(PROFILES[profile])}…`]
    },
  },
  theme: {
    description: "switch theme (light | dark)",
    args: ["light", "dark"],
    run: (theme, actions) => {
      if (theme && theme !== "light" && theme !== "dark")
        return usage("theme", ["light", "dark"])
      const next = theme ?? (actions.theme === "dark" ? "light" : "dark")
      actions.setTheme(next)
      return [`Switched to ${next} mode`]
    },
  },
  clear: {
    description: "clear the screen",
    run: (_, actions) => actions.clear(),
  },
  exit: {
    description: "close the terminal",
    run: (_, actions) => actions.close(),
  },
  sudo: {
    description: "",
    hidden: true,
    run: () => ["Nice try 😄 — you're not in the sudoers file."],
  },
}

const VISIBLE_COMMANDS = Object.keys(COMMANDS).filter(
  (name) => !COMMANDS[name].hidden,
)

/** Looks up a command by name (own keys only, so "constructor" etc. aren't commands). */
export function getCommand(name: string) {
  return Object.hasOwn(COMMANDS, name) ? COMMANDS[name] : undefined
}

function commonPrefix(words: string[]) {
  return words.reduce((prefix, word) => {
    while (!word.startsWith(prefix)) prefix = prefix.slice(0, -1)
    return prefix
  })
}

/**
 * Tab completion for a command name or its argument, like a shell.
 *
 * @returns `value` — the completed input; `options` — every match, when more than one fits.
 */
export function completeInput(input: string): {
  value: string
  options: string[]
} {
  const parts = input.trimStart().split(/\s+/)
  if (parts.length > 2) return { value: input, options: [] }

  const [name, arg] = parts
  const isArgument = arg !== undefined
  const candidates = isArgument
    ? (getCommand(name.toLowerCase())?.args ?? [])
    : VISIBLE_COMMANDS
  const partial = (isArgument ? arg : name).toLowerCase()
  const matches = candidates.filter((candidate) =>
    candidate.startsWith(partial),
  )
  if (matches.length === 0) return { value: input, options: [] }

  const completed =
    matches.length === 1 ? `${matches[0]} ` : commonPrefix(matches)
  return {
    value: isArgument ? `${name} ${completed}` : completed,
    options: matches.length > 1 ? matches : [],
  }
}
