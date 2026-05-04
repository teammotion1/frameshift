const tools = ['After Effects', 'Premiere Pro', 'DaVinci Resolve', 'Apple Motion', 'Figma', 'Photoshop'];

export function ToolsShowcase() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {tools.map((tool) => (
        <div key={tool} className="soft-card px-4 py-5 text-sm text-ink dark:text-white">
          {tool}
        </div>
      ))}
    </div>
  );
}
