'use client';

import { useState } from 'react';

const faqs = [
  ['What do you need to start?', 'A short brief, target format, reference links, delivery deadline, and any brand fonts or assets.'],
  ['Can you convert old templates?', 'Yes. I adapt MOGRT, Apple Motion, and DaVinci Resolve projects while keeping pacing and typography consistent.'],
  ['What subtitle exports are supported?', 'The tool is prepared for SRT, VTT, and a server-rendered burned-in video export workflow.']
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map(([question, answer], index) => (
        <div key={question} className="soft-card p-5">
          <button type="button" className="flex w-full items-center justify-between gap-4 text-left" onClick={() => setOpen(open === index ? null : index)}>
            <span className="font-heading text-2xl text-ink dark:text-white">{question}</span>
            <span className="text-xl text-ink dark:text-white">{open === index ? '−' : '+'}</span>
          </button>
          {open === index && <p className="mt-4 text-ink/72 dark:text-white/72">{answer}</p>}
        </div>
      ))}
    </div>
  );
}
