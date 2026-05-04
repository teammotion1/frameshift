'use client';

import { useCallback, useMemo, useState } from 'react';
import { useDropzone } from 'react-dropzone';

const styles = ['minimal', 'bold', 'cinematic', 'neon', 'handwritten'];

export function SubtitleTool() {
  const [file, setFile] = useState<File | null>(null);
  const [style, setStyle] = useState('minimal');
  const [fontFamily, setFontFamily] = useState('Inter');
  const [color, setColor] = useState('#ffffff');
  const [position, setPosition] = useState('bottom');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFile(acceptedFiles[0] || null);
    setResult(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'video/*': [] },
    maxFiles: 1
  });

  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

  const generate = async () => {
    if (!file) return;
    setLoading(true);
    const body = new FormData();
    body.append('video', file);
    body.append('style', style);
    body.append('fontFamily', fontFamily);
    body.append('color', color);
    body.append('position', position);

    const response = await fetch('/api/subtitle', {
      method: 'POST',
      body
    });
    const data = await response.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-6">
        <div {...getRootProps()} className="soft-card cursor-pointer border-dashed p-8 text-center">
          <input {...getInputProps()} />
          <p className="font-heading text-3xl text-ink dark:text-white">{isDragActive ? 'Drop your video here' : 'Drag and drop a vertical video'}</p>
          <p className="mt-3 text-sm text-ink/60 dark:text-white/60">Max 5 minutes. MP4, MOV, or WebM.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <select value={style} onChange={(e) => setStyle(e.target.value)} className="field-input">
            {styles.map((item) => <option key={item}>{item}</option>)}
          </select>
          <input value={fontFamily} onChange={(e) => setFontFamily(e.target.value)} placeholder="Font family" className="field-input" />
          <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="field-input h-12 p-2" />
          <select value={position} onChange={(e) => setPosition(e.target.value)} className="field-input">
            <option value="top">Top</option>
            <option value="middle">Middle</option>
            <option value="bottom">Bottom</option>
          </select>
        </div>

        <button onClick={generate} disabled={!file || loading} className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 py-3 text-sm text-cream disabled:opacity-60 dark:bg-rose dark:text-ink">
          {loading ? 'Generating…' : 'Generate'}
        </button>

        {result && (
          <div className="soft-card space-y-3 p-5 text-sm text-ink dark:text-white">
            <p>SRT export ready.</p>
            <p>VTT export ready.</p>
            <p>Preview transcript: {result.transcript?.[0]?.text}</p>
            <a href={`data:text/plain;charset=utf-8,${encodeURIComponent(result.srtContent || '')}`} download="subtitles.srt" className="inline-block rounded-full border border-ink/10 px-4 py-2 dark:border-white/10">Download SRT</a>
          </div>
        )}
      </div>

      <div className="soft-card p-4 md:p-6">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[24px] bg-ink">
          {previewUrl ? (
            <>
              <video src={previewUrl} controls className="h-full w-full object-cover" />
              <div className={`pointer-events-none absolute inset-x-4 ${position === 'top' ? 'top-6' : position === 'middle' ? 'top-1/2 -translate-y-1/2' : 'bottom-6'} text-center`}>
                <p style={{ color, fontFamily }} className={`inline-block rounded-2xl px-4 py-2 text-lg ${style === 'bold' ? 'bg-black/70 font-semibold' : 'bg-black/45'} text-white`}>
                  Real-time subtitle preview appears here.
                </p>
              </div>
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-white/70">Video preview</div>
          )}
        </div>
      </div>
    </div>
  );
}
