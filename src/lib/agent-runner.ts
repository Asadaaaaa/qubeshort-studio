export type LocalAgentId = "claude" | "codex" | "antigravity";

export interface LocalAgentDescriptor {
  id: LocalAgentId;
  label: string;
  binary: string;
  commandTemplate: string;
}

export const LOCAL_AGENTS: LocalAgentDescriptor[] = [
  {
    id: "antigravity",
    label: "Antigravity (agy)",
    binary: "agy",
    commandTemplate: 'agy --prompt "/qubeshort <PROMPT>"',
  },
  {
    id: "claude",
    label: "Claude Code CLI",
    binary: "claude",
    commandTemplate: 'claude -p "/qubeshort <PROMPT>" --output-format stream-json',
  },
  {
    id: "codex",
    label: "OpenAI Codex CLI",
    binary: "codex",
    commandTemplate: 'codex exec "/qubeshort <PROMPT>"',
  },
];
