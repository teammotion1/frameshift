import { NextRequest, NextResponse } from 'next/server';

function toSrt(text: string) {
  return `1
00:00:00,000 --> 00:00:02,500
${text}
`;
}

function toVtt(text: string) {
  return `WEBVTT

00:00:00.000 --> 00:00:02.500
${text}
`;
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const style = String(formData.get('style') || 'minimal');
  const fontFamily = String(formData.get('fontFamily') || 'Inter');
  const color = String(formData.get('color') || '#ffffff');
  const position = String(formData.get('position') || 'bottom');

  const transcriptText = 'Your generated subtitles will appear here.';

  return NextResponse.json({
    status: 'ready',
    style,
    fontFamily,
    color,
    position,
    transcript: [{ start: 0, end: 2.5, text: transcriptText }],
    srtContent: toSrt(transcriptText),
    vttContent: toVtt(transcriptText)
  });
}
