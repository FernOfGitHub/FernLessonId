import { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import readme from '../../README.md?raw';
import changes from '../../CHANGELOG.md?raw';

/**
 * Read me / Changes page, opened from the version line on the welcome page.
 * Shows README.md and CHANGELOG.md, so those files are the only copy of the text.
 */
const DOCS = [
  { id: 'readme', label: 'Read me', text: readme },
  { id: 'changes', label: 'Changes', text: changes },
];

/** Handles only the Markdown used in those two files: # and ## headings, "- " lists, paragraphs, [text](https://...) links. */
function renderInline(text: string) {
  return text.split(/(\[[^\]]+\]\(https:[^)\s]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((https:[^)\s]+)\)$/);
    if (!link) return part;
    return (
      <a
        key={i}
        href={link[2]}
        target="_blank"
        rel="noopener noreferrer"
        className="text-green-700 hover:text-green-900 underline underline-offset-2"
      >
        {link[1]}
      </a>
    );
  });
}

function renderMarkdown(text: string) {
  return text
    .replace(/\r\n/g, '\n')
    .trim()
    .split(/\n{2,}/)
    .map((block, i) => {
      if (block.startsWith('## ')) {
        return <h3 key={i} className="text-lg font-semibold text-gray-800 pt-2">{renderInline(block.slice(3))}</h3>;
      }
      if (block.startsWith('# ')) {
        return <h2 key={i} className="text-2xl font-bold text-gray-800">{renderInline(block.slice(2))}</h2>;
      }
      if (block.startsWith('- ')) {
        return (
          <ul key={i} className="list-disc pl-5 space-y-1">
            {block.split('\n').map((item, j) => (
              <li key={j}>{renderInline(item.replace(/^- /, ''))}</li>
            ))}
          </ul>
        );
      }
      return <p key={i}>{renderInline(block)}</p>;
    });
}

export function ProjectDocs({ onBack }: { onBack: () => void }) {
  const [docId, setDocId] = useState(DOCS[0].id);
  const doc = DOCS.find((d) => d.id === docId) ?? DOCS[0];
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg px-3 py-2 -ml-2 transition w-fit"
        >
          <ChevronLeft size={20} />
          Back
        </button>
        <div className="flex gap-2 mb-6">
          {DOCS.map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={d.id === doc.id}
              onClick={() => setDocId(d.id)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                d.id === doc.id ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
        <div className="space-y-4 text-gray-700 leading-relaxed">{renderMarkdown(doc.text)}</div>
      </div>
    </div>
  );
}
