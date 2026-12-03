export function parseSources(sourcesStr?: string): string[] {
  if (!sourcesStr) return [];
  const lines = sourcesStr.split('\n');
  const urls: string[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const mdMatch = trimmed.match(/\[([^\]]+)\]\(([^)]+)\)/);
    if (mdMatch) {
      urls.push(mdMatch[2]);
    } else {
      const cleanUrl = trimmed.replace(/^-\s*/, '').trim();
      if (cleanUrl.startsWith('http')) {
        urls.push(cleanUrl);
      }
    }
  }
  return urls;
}

export function extractFaqs(content: string): { question: string; answer: string }[] {
  const faqs: { question: string; answer: string }[] = [];
  const faqSectionIndex = content.indexOf('Preguntas frecuentes');
  if (faqSectionIndex === -1) return faqs;

  const sectionContent = content.slice(faqSectionIndex);

  // Try HTML parsing first (if compiled HTML)
  const h3HtmlRegex = /<h3>(.*?)<\/h3>\s*<p>(.*?)<\/p>/gi;
  let match;
  while ((match = h3HtmlRegex.exec(sectionContent)) !== null) {
    const q = match[1].replace(/<[^>]*>/g, '').trim();
    const a = match[2].replace(/<[^>]*>/g, '').trim();
    if (q && a) {
      faqs.push({ question: q, answer: a });
    }
  }

  if (faqs.length > 0) return faqs;

  // Try Markdown parsing (if raw markdown body)
  const lines = sectionContent.split('\n');
  let currentQ = '';
  let currentA: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('### ')) {
      if (currentQ && currentA.length > 0) {
        faqs.push({ question: currentQ, answer: currentA.join(' ').trim() });
        currentA = [];
      }
      currentQ = line.replace(/^###\s+/, '').trim();
    } else if (currentQ && line && !line.startsWith('#') && !line.startsWith('---')) {
      currentA.push(line);
    } else if (currentQ && (!line || line.startsWith('##'))) {
      if (currentQ && currentA.length > 0) {
        faqs.push({ question: currentQ, answer: currentA.join(' ').trim() });
        currentQ = '';
        currentA = [];
      }
    }
  }
  if (currentQ && currentA.length > 0) {
    faqs.push({ question: currentQ, answer: currentA.join(' ').trim() });
  }

  return faqs;
}
