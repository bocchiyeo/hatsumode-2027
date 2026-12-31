import type { Full2027Profile, OmikujiSlip } from '../engine/types';

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines?: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
      if (maxLines && lines.length === maxLines) {
        // Append ellipsis to the final kept line if words remain
        let last = lines[maxLines - 1];
        while (last.length > 0 && ctx.measureText(`${last}…`).width > maxWidth) {
          last = last.slice(0, -1).trimEnd();
        }
        lines[maxLines - 1] = `${last}…`;
        return lines;
      }
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Generates a high-DPI framed vertical washi PNG keepsake card containing all 8 shrine clauses
 * with graceful ellipsis wrapping and triggers a clean browser download.
 */
export async function downloadOmikujiCardPng(
  profile: Full2027Profile,
  slip: OmikujiSlip
): Promise<void> {
  if (typeof document === 'undefined') return;
  if ('fonts' in document) {
    await document.fonts.ready;
  }

  const width = 900;
  const height = 1660;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  const isUnlucky = slip.tierMeta.isUnlucky;
  const accent = isUnlucky ? '#3A3532' : slip.tierMeta.accentHex;

  // Washi paper background
  ctx.fillStyle = '#F8F4EA';
  ctx.fillRect(0, 0, width, height);

  const grad = ctx.createRadialGradient(width / 2, height * 0.35, 100, width / 2, height / 2, 980);
  grad.addColorStop(0, 'rgba(255, 253, 248, 0.72)');
  grad.addColorStop(1, 'rgba(220, 206, 178, 0.3)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  for (let i = 0; i < 460; i++) {
    const x = (i * 197) % width;
    const y = (i * 353) % height;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(122, 82, 48, 0.035)' : 'rgba(255, 255, 255, 0.28)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Double vermilion frame
  ctx.strokeStyle = '#C83E2B';
  ctx.lineWidth = 4;
  ctx.strokeRect(44, 44, width - 88, height - 88);
  ctx.strokeStyle = 'rgba(200, 62, 43, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(58, 58, width - 116, height - 116);

  // Corner gold diamonds
  ctx.fillStyle = '#9A7222';
  for (const [cx, cy] of [
    [44, 44],
    [width - 44, 44],
    [44, height - 44],
    [width - 44, height - 44],
  ]) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-7, -7, 14, 14);
    ctx.restore();
  }

  // Header metadata
  ctx.textAlign = 'center';
  ctx.fillStyle = '#7A5230';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('令和九年 · 丁未 · REIWA 9 (2027)', width / 2, 126);

  ctx.fillStyle = '#4A4239';
  ctx.font = '500 20px "Shippori Mincho", Georgia, serif';
  ctx.fillText(`御神籤 · 第 ${slip.stickNumber} 番  |  Stick #${slip.stickNumber}`, width / 2, 166);

  ctx.strokeStyle = 'rgba(154, 114, 34, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(220, 196);
  ctx.lineTo(width - 220, 196);
  ctx.stroke();

  // Giant fortune tier kanji
  ctx.fillStyle = accent;
  ctx.font = '800 132px "Shippori Mincho", "Noto Serif JP", Georgia, serif';
  ctx.fillText(slip.tierMeta.kanji, width / 2, 348);

  ctx.fillStyle = '#1E1B18';
  ctx.font = '700 30px "Shippori Mincho", Georgia, serif';
  ctx.fillText(`${slip.tierMeta.romaji} (${slip.tierMeta.english})`, width / 2, 402);

  // Vermilion hanko seal on top right
  if (slip.isOfficial) {
    ctx.save();
    ctx.translate(width - 170, 286);
    ctx.rotate(-0.12);
    ctx.strokeStyle = '#B83422';
    ctx.lineWidth = 4;
    ctx.strokeRect(-44, -44, 88, 88);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-38, -38, 76, 76);
    ctx.fillStyle = '#B83422';
    ctx.font = '700 23px "Shippori Mincho", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('初詣', 0, -6);
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('2027', 0, 24);
    ctx.restore();
    ctx.textAlign = 'center';
  }

  // Birthdate Profile pills
  const pills = [
    `${profile.nineStar.kanji} (#${profile.nineStar.rank2027})`,
    `${profile.eto.fullKanji} ${profile.eto.animalEn}`,
    profile.saikyoRank ? `Rank #${profile.saikyoRank.rank}/576` : `${profile.zodiac.name}`,
  ];
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  let pillX = 110;
  const pillY = 444;
  const pillW = 216;
  const gap = 16;
  for (const label of pills) {
    ctx.fillStyle = '#EFE8D8';
    ctx.strokeStyle = 'rgba(122, 82, 48, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, 44, 22);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1E1B18';
    ctx.textAlign = 'center';
    ctx.fillText(label, pillX + pillW / 2, pillY + 28, pillW - 20);
    pillX += pillW + gap;
  }

  // Poetic Verse Box
  ctx.fillStyle = '#FCF9F2';
  ctx.strokeStyle = 'rgba(154, 114, 34, 0.42)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(104, 520, width - 208, 210, 12);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#1E1B18';
  ctx.font = 'italic 500 25px "Shippori Mincho", Georgia, serif';
  slip.verseLines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, 582 + idx * 40, width - 260);
  });

  // Summary paragraph (with ellipsis if overflowing)
  ctx.fillStyle = '#4A4239';
  ctx.font = '400 20px "Plus Jakarta Sans", sans-serif';
  const summaryLines = wrapText(ctx, slip.summary, width - 216, 3);
  summaryLines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, 782 + idx * 30);
  });

  // All 8 shrine clauses in a clean 2x4 grid
  const gridX = [104, 464];
  const cardW = 332;
  const cardH = 116;
  const rowGap = 14;
  const startY = 890;

  slip.clauses.forEach((clause, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = gridX[col];
    const y = startY + row * (cardH + rowGap);

    ctx.fillStyle = '#FBF8F0';
    ctx.strokeStyle = 'rgba(122, 82, 48, 0.22)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 10);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#B83422';
    ctx.font = '700 18px "Shippori Mincho", Georgia, serif';
    ctx.fillText(`${clause.labelKanji}  ${clause.labelEn}`, x + 16, y + 32, cardW - 32);

    ctx.fillStyle = '#2B2622';
    ctx.font = '400 15.5px "Plus Jakarta Sans", sans-serif';
    const cLines = wrapText(ctx, clause.text, cardW - 32, 3);
    cLines.forEach((l, li) => {
      ctx.fillText(l, x + 16, y + 58 + li * 22);
    });
  });

  // Lucky footer strip
  const footerY = startY + 4 * (cardH + rowGap) + 18;
  ctx.fillStyle = '#EFE8D8';
  ctx.beginPath();
  ctx.roundRect(104, footerY, width - 208, 106, 10);
  ctx.fill();

  const colCenters = [228, width / 2, width - 228];
  const dirLabel = slip.luckyDirection.label.includes('NNW')
    ? 'NNW 345° (恵方)'
    : slip.luckyDirection.label;

  ctx.textAlign = 'center';
  ctx.fillStyle = '#5C5349';
  ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('LUCKY COLOR', colCenters[0], footerY + 38);
  ctx.fillText('LUCKY CHARM', colCenters[1], footerY + 38);
  ctx.fillText('LUCKY DIRECTION', colCenters[2], footerY + 38);

  ctx.fillStyle = '#1E1B18';
  ctx.font = '700 18px "Shippori Mincho", Georgia, serif';
  ctx.fillText(`${slip.luckyColor.kanji} ${slip.luckyColor.name.split(' ')[0]}`, colCenters[0], footerY + 74, 210);
  ctx.fillText(slip.luckyItem.name, colCenters[1], footerY + 74, 220);
  ctx.fillText(dirLabel, colCenters[2], footerY + 74, 210);

  // Subtle colophon
  ctx.fillStyle = '#6B6258';
  ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('hatsumode-2027 · Reiwa 9 Traditional Kuji & Kyūsei Kigaku Almanac', width / 2, footerY + 150);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), 'image/png')
  );
  if (!blob) throw new Error('Failed to render PNG image');

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `omikuji-2027-stick-${slip.stickNumber}-${slip.tier}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
