export function buildLessonPackage({ title, subject, steps = [] }) {
  if (!title || !String(title).trim()) throw new Error('Título obrigatório');
  const pkg = {
    schema: 'aulalocal-v1',
    title: String(title).trim(),
    subject: String(subject || 'Geral').trim(),
    steps: steps.map((s, i) => ({ order: i + 1, text: String(s).trim() })).filter((s) => s.text)
  };
  const json = JSON.stringify(pkg);
  return { pkg, byteSize: Buffer.byteLength(json, 'utf8'), json };
}
