export type CertificateInfo = {
  learnerName: string;
  title: string;
  subtitle: string;
  date: string;
  kind: 'module' | 'course';
};

const WIDTH = 1600;
const HEIGHT = 1120;

function drawQuantumMotif(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * i);
    ctx.beginPath();
    ctx.ellipse(0, 0, r, r * 0.4, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = '#5eead4';
  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function renderCertificate(info: CertificateInfo): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#06060c';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const aurora = ctx.createRadialGradient(WIDTH * 0.2, HEIGHT * 0.1, 0, WIDTH * 0.2, HEIGHT * 0.1, WIDTH * 0.6);
  aurora.addColorStop(0, 'rgba(94, 234, 212, 0.18)');
  aurora.addColorStop(1, 'rgba(94, 234, 212, 0)');
  ctx.fillStyle = aurora;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const aurora2 = ctx.createRadialGradient(WIDTH * 0.85, HEIGHT * 0.15, 0, WIDTH * 0.85, HEIGHT * 0.15, WIDTH * 0.5);
  aurora2.addColorStop(0, 'rgba(129, 140, 248, 0.16)');
  aurora2.addColorStop(1, 'rgba(129, 140, 248, 0)');
  ctx.fillStyle = aurora2;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const borderGrad = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  borderGrad.addColorStop(0, '#5eead4');
  borderGrad.addColorStop(1, '#818cf8');
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, WIDTH - 72, HEIGHT - 72);
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(244, 246, 251, 0.25)';
  ctx.strokeRect(58, 58, WIDTH - 116, HEIGHT - 116);

  drawQuantumMotif(ctx, WIDTH / 2, 160, 48);

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(139, 146, 171, 1)';
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText('PHANTOMQ RESEARCH HUB', WIDTH / 2, 280);

  ctx.fillStyle = '#f4f6fb';
  ctx.font = '800 56px Inter, sans-serif';
  ctx.fillText(
    info.kind === 'course' ? 'Certificate of Course Completion' : 'Certificate of Completion',
    WIDTH / 2,
    360
  );

  ctx.fillStyle = 'rgba(195, 201, 220, 1)';
  ctx.font = '400 26px Inter, sans-serif';
  ctx.fillText('This certifies that', WIDTH / 2, 440);

  ctx.fillStyle = '#5eead4';
  ctx.font = '700 64px Inter, sans-serif';
  ctx.fillText(info.learnerName, WIDTH / 2, 530);

  ctx.fillStyle = 'rgba(195, 201, 220, 1)';
  ctx.font = '400 26px Inter, sans-serif';
  ctx.fillText(
    info.kind === 'course' ? 'has successfully completed the course' : 'has successfully completed the module',
    WIDTH / 2,
    600
  );

  ctx.fillStyle = '#f4f6fb';
  ctx.font = '700 40px Inter, sans-serif';
  wrapText(ctx, info.title, WIDTH / 2, 660, WIDTH - 300, 48);

  ctx.fillStyle = 'rgba(139, 146, 171, 1)';
  ctx.font = '400 22px Inter, sans-serif';
  ctx.fillText(info.subtitle, WIDTH / 2, 730);

  ctx.strokeStyle = 'rgba(244, 246, 251, 0.2)';
  ctx.beginPath();
  ctx.moveTo(WIDTH / 2 - 180, 920);
  ctx.lineTo(WIDTH / 2 + 180, 920);
  ctx.stroke();
  ctx.fillStyle = 'rgba(139, 146, 171, 1)';
  ctx.font = '400 20px "JetBrains Mono", monospace';
  ctx.fillText(info.date, WIDTH / 2, 955);

  return canvas;
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(' ');
  let line = '';
  let lineY = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, lineY);
      line = word;
      lineY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, lineY);
}

export function downloadCertificate(info: CertificateInfo, filename: string) {
  const canvas = renderCertificate(info);
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, 'image/png');
}
