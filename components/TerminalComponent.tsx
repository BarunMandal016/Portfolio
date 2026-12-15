"use client"

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { ChevronsLeftRight, Folder, Minus, X } from "lucide-react"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { completeInput, getCommand, type TerminalActions } from "@/lib/terminal"

const WELCOME = ["barun.dev v2 — type help to get started", ""]

export default function TerminalComponent({
  children,
}: {
  children: ReactNode
}) {
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [lines, setLines] = useState<string[]>(WELCOME)
  const [input, setInput] = useState("")
  const [history, setHistory] = useState<string[]>([])
  // Position while browsing history with ↑/↓; history.length means "a new, empty line"
  const [historyIndex, setHistoryIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Ctrl/⌘ + K opens and closes the terminal from anywhere on the site
  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [lines])

  const print = (...newLines: string[]) =>
    setLines((prev) => [...prev, ...newLines])

  const execute = async (rawInput: string) => {
    const commandLine = rawInput.trim()
    if (!commandLine) return

    setHistory((prev) => [...prev, commandLine])
    setHistoryIndex(history.length + 1)

    const [name, arg] = commandLine.toLowerCase().split(/\s+/)
    const command = getCommand(name)
    if (!command) {
      print(`$ ${commandLine}`, `command not found: ${name} — type help`, "")
      return
    }

    let cleared = false
    const actions: TerminalActions = {
      navigate: (href) => router.push(href),
      openUrl: (url) => window.open(url, "_blank", "noopener,noreferrer"),
      copy: (text) => navigator.clipboard.writeText(text),
      setTheme,
      theme: resolvedTheme,
      clear: () => {
        cleared = true
      },
      close: () => setOpen(false),
    }

    const output = (await command.run(arg, actions)) ?? []
    if (cleared) setLines([])
    else print(`$ ${commandLine}`, ...output, "")
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
      case "Enter":
        void execute(input)
        setInput("")
        break

      case "Tab": {
        event.preventDefault()
        const { value, options } = completeInput(input)
        setInput(value)
        if (options.length > 0) print(`$ ${input}`, options.join("  "), "")
        break
      }

      case "ArrowUp": {
        event.preventDefault()
        const index = Math.max(historyIndex - 1, 0)
        if (history[index] !== undefined) {
          setHistoryIndex(index)
          setInput(history[index])
        }
        break
      }

      case "ArrowDown": {
        event.preventDefault()
        const index = Math.min(historyIndex + 1, history.length)
        setHistoryIndex(index)
        setInput(history[index] ?? "")
        break
      }

      case "l":
        // Ctrl+L clears the screen, like a real terminal
        if (event.ctrlKey) {
          event.preventDefault()
          setLines([])
        }
        break
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        className="bg-[#0d1117] rounded-xl h-[60vh] p-0! max-w-2xl! border-accent-blue/20"
        showCloseButton={false}
        onOpenAutoFocus={(e) => {
          e.preventDefault()
          inputRef.current?.focus()
        }}
      >
        <div className="text-green-400 font-mono text-sm size-full flex flex-col rounded-xl overflow-hidden">
          <div className="bg-[#161b22] w-full flex rounded-t-xl px-3 py-2.5 shrink-0">
            <div className="flex gap-2 items-center group">
              <DialogClose aria-label="Close terminal">
                <div className="bg-red-500 rounded-full size-3 hover:brightness-110 transition">
                  <X className="size-full text-black/50 opacity-0 group-hover:opacity-100 transition" />
                </div>
              </DialogClose>
              <div
                className="bg-yellow-500 rounded-full size-3"
                aria-hidden="true"
              >
                <Minus className="size-full text-black/50 opacity-0 group-hover:opacity-100 transition" />
              </div>
              <div
                className="bg-green-500 rounded-full size-3 -rotate-45"
                aria-hidden="true"
              >
                <ChevronsLeftRight className="size-full text-black/50 opacity-0 group-hover:opacity-100 transition" />
              </div>
            </div>
            <div className="flex items-center flex-1 justify-center text-xs text-gray-400 gap-1">
              <Folder className="h-3.5" />
              <span>barun@portfolio:~</span>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 p-3 overflow-y-auto cursor-text"
            onClick={() => inputRef.current?.focus()}
            onKeyDown={(e) => {
              if (e.key === "Enter") inputRef.current?.focus()
            }}
            role="log"
            tabIndex={-1}
            aria-label="Terminal output"
          >
            {lines.map((line, i) => (
              <div
                key={i}
                className={`whitespace-pre-wrap wrap-break-word ${
                  line.startsWith("$") ? "text-accent-blue" : "text-gray-300"
                }`}
              >
                {line || "\u00A0"}
              </div>
            ))}
            <div className="flex items-center">
              <span className="text-accent-blue">$&nbsp;</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="bg-transparent outline-none flex-1 text-gray-200 caret-accent-blue"
                aria-label="Terminal input"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
              />
            </div>
          </div>
        </div>
        <DialogTitle className="sr-only">Terminal</DialogTitle>
        <DialogDescription className="sr-only">
          Interactive terminal — type help for available commands
        </DialogDescription>
      </DialogContent>
    </Dialog>
  )
}
