// Minimal inline emphasis for shared resume copy; all text remains escaped by React.
export default function ResumeText({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index} className={/^\d/.test(part.slice(2)) ? 'font-bold text-blue-600 dark:text-blue-400' : 'font-bold text-slate-800 dark:text-slate-100'}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={index} className="rounded bg-slate-100 px-1 text-xs dark:bg-slate-800">{part.slice(1, -1)}</code>;
    }
    return part;
  });
}
