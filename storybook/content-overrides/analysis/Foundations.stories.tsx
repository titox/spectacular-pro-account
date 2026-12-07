// Hand-edited copy of the generated page (content-overrides always wins).
//
// One analysis, two tabs: Report (the dashboard — not built yet) and Specs
// (the analysis's own YAML, fetched from the statically served specs/ tree).
import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react';

const FILES: string[] = ["foundations.yaml","foundations/color.yaml","foundations/colorStack.yaml","foundations/dimension.yaml","foundations/effects.yaml","foundations/icons.yaml","foundations/string.yaml","foundations/typography.yaml"];


// Hidden on purpose: documentation-artwork items ("Spectacular…"), dot-prefixed utility
// styles (".Utilities/…") and the one Geist style ("Text/Extra Small"). A YAML list item
// is dropped together with everything nested under it.
const HIDE = /Spectacular|^\s*-\s+(\$token:\s+)?\.Utilities|Text\/Extra Small/;
function hideItems(text: string): string {
  const out: string[] = [];
  let skipIndent = -1;
  for (const line of text.split('\n')) {
    const indent = line.length - line.trimStart().length;
    if (skipIndent >= 0) {
      if (line.trim() === '' || indent > skipIndent) continue;
      skipIndent = -1;
    }
    if (/^\s*- /.test(line) && HIDE.test(line)) { skipIndent = indent; continue; }
    out.push(line);
  }
  return out.join('\n');
}

const tabStyle = (active: boolean): React.CSSProperties => ({
  padding: '10px 16px',
  border: 'none',
  background: 'none',
  cursor: 'pointer',
  font: 'inherit',
  fontWeight: active ? 700 : 400,
  borderBottom: active ? '2px solid currentColor' : '2px solid transparent',
  opacity: active ? 1 : 0.7,
});

function YamlFile({ file }: { file: string }) {
  const [text, setText] = React.useState<string | null>(null);
  React.useEffect(() => {
    let live = true;
    fetch(`/specs/analysis/${file}`)
      .then((r) => (r.ok ? r.text() : `# ${r.status} — could not load ${file}`))
      .then((t) => live && setText(hideItems(t)))
      .catch((e) => live && setText(`# ${String(e)}`));
    return () => { live = false; };
  }, [file]);
  if (text === null) return <p>Loading {file}…</p>;
  return (
    <pre style={{ overflow: 'auto', maxHeight: '70vh', padding: 16, fontSize: 12, lineHeight: 1.5, background: 'rgba(0,0,0,0.03)', borderRadius: 4 }}>
      {text}
    </pre>
  );
}

function SpecsTab() {
  const [file, setFile] = React.useState(FILES[0]);
  return (
    <div>
      {FILES.length > 1 && (
        <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid rgba(0,0,0,0.1)', marginBottom: 12 }}>
          {FILES.map((f) => (
            <button key={f} style={tabStyle(f === file)} onClick={() => setFile(f)}>
              {f.replace(/^foundations[./]?/, '') || 'index'}
            </button>
          ))}
        </div>
      )}
      <YamlFile file={file} />
    </div>
  );
}

function FoundationsPage() {
  // Specs lands first while the Report is a placeholder (specs#653): the data
  // a reader came for should not be one tab away behind a "not built yet".
  // When a dashboard lands (specs#637–#640), flip the default back to report.
  const [tab, setTab] = React.useState<'report' | 'specs'>('specs');
  return (
    <>
      <h1>Foundations</h1>
      <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid rgba(0,0,0,0.1)', margin: '16px 0' }}>
        <button style={tabStyle(tab === 'report')} onClick={() => setTab('report')}>Report</button>
        <button style={tabStyle(tab === 'specs')} onClick={() => setTab('specs')}>Specs</button>
      </div>
      {tab === 'report' ? (
        <p style={{ opacity: 0.7 }}>
          The Foundations report dashboard is not built yet. The analysis data it
          will summarize is on the Specs tab, and stays a durable file under{' '}
          <code>specs/analysis/</code> either way.
        </p>
      ) : (
        <SpecsTab />
      )}
    </>
  );
}

const meta = {
  title: 'Analysis/Foundations',
  parameters: { docs: { page: FoundationsPage } },
} satisfies Meta;

export default meta;
export const Page: StoryObj = { render: () => <FoundationsPage /> };
