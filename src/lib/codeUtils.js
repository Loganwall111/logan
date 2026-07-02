export function extractCode(markdown, language) {
  if (!markdown) return '';

  if (language) {
    const regex = new RegExp('```' + language + '\\n([\\s\\S]*?)```', 'i');
    const match = markdown.match(regex);
    if (match) return match[1].trim();
  }

  const anyMatch = markdown.match(/```(?:\w+)?\n([\s\S]*?)```/);
  if (anyMatch) return anyMatch[1].trim();

  return '';
}

export function stripMarkdown(text) {
  if (!text) return '';
  return text
    .replace(/```[\s\S]*?```/g, ' code block ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[*#>_~|]/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}