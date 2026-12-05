// Toast container: terminal-style messages are created by src/lib/terminal.js
// and appended into #toasts (same behaviour as the artifact).
export default function TerminalMessages() {
  return <div id="toasts" aria-live="polite"></div>;
}
