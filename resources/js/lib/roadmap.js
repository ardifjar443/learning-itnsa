// Format sama dengan src/content/roadmap.md: "## YYYY-MM | Judul" lalu bagian "### Nama".
const TEXT_KEYS = ['tingkat', 'level', 'tujuan', 'output'];
const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

export function monthName(id) {
  const [year, month] = String(id).split('-');

  return monthNames[Number(month) - 1] ? `${monthNames[Number(month) - 1]} ${year}` : id;
}

export function parseRoadmap(markdown) {
  return markdown.replace(/\r\n/g, '\n').replace(/<!--[\s\S]*?-->/g, '').split(/^## /m).slice(1).map((block) => {
    const [head, ...parts] = block.split(/^### /m);
    const [id, title = ''] = head.split('\n')[0].split('|').map((text) => text.trim());
    const month = { id, title, tingkat: '', level: '', tujuan: '', output: '', praktik: [], tracks: [] };

    for (const part of parts) {
      const [name, ...lines] = part.split('\n');
      const key = name.trim().toLowerCase();
      const items = lines.filter((line) => line.startsWith('- ')).map((line) => line.slice(2).trim());

      if (TEXT_KEYS.includes(key)) month[key] = lines.map((line) => line.trim()).filter(Boolean).join(' ');
      else if (key === 'praktik') month.praktik = items;
      else if (items.length) month.tracks.push({ name: name.trim(), topics: items });
    }

    return month;
  });
}

// Kata umum diabaikan saat mencocokkan topik dengan judul materi (sama dengan situs statis).
const IGNORED = new Set(['dan', 'dengan', 'untuk', 'pada', 'dalam', 'dari', 'sebagai', 'yang', 'atau', 'secara', 'setelah',
  'sesuai', 'melalui', 'terhadap', 'antar', 'seluruh', 'dasar', 'pengenalan', 'pengantar', 'pengayaan', 'lanjutan',
  'konfigurasi', 'server', 'modul', 'materi', 'jaringan', 'sistem']);

const words = (text) => new Set((text.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((word) => word.length > 2 && !IGNORED.has(word)));

export function findLesson(topic, lessons) {
  const wanted = words(topic);
  let best = null;

  for (const lesson of lessons) {
    const found = words(`${lesson.title} ${lesson.summary ?? ''}`);
    const matches = [...wanted].filter((word) => found.has(word)).length;
    if (!best || matches > best.matches) best = { lesson, matches };
  }

  return best && (best.matches >= 2 || (lessons.length === 1 && best.matches > 0)) ? best.lesson : null;
}
