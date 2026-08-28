/**
 * Medium RSS parsing, kept separate from the HTTP layer so it can be tested
 * against fixture XML without opening a socket.
 */

export function decodeEntities(str) {
  return str
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, '&');
}

export function stripTags(html) {
  return decodeEntities(html.replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function unwrapCdata(raw) {
  const cdata = raw.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  return (cdata ? cdata[1] : raw).trim();
}

/** Inner text of the first matching tag, CDATA unwrapped. */
export function tagText(xml, tag) {
  const m = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'i'));
  return m ? unwrapCdata(m[1].trim()) : '';
}

/** Inner text of every matching tag, CDATA unwrapped and entity-decoded. */
export function allTagTexts(xml, tag) {
  const out = [];
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'gi');
  let m;
  while ((m = re.exec(xml))) out.push(decodeEntities(unwrapCdata(m[1].trim())));
  return out;
}

export function parseFeed(xml, maxPosts = 6) {
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];

  return items.slice(0, maxPosts).map((item) => {
    const content = tagText(item, 'content:encoded') || tagText(item, 'description');
    const thumb = content.match(/<img[^>]+src=["']([^"']+)["']/i);
    const pubDate = tagText(item, 'pubDate');
    const parsed = pubDate ? new Date(pubDate) : null;

    return {
      title: decodeEntities(tagText(item, 'title')),
      link: tagText(item, 'link').split('?')[0],
      isoDate: parsed && !Number.isNaN(parsed.getTime()) ? parsed.toISOString() : null,
      categories: allTagTexts(item, 'category'),
      excerpt: stripTags(content).slice(0, 220),
      thumbnail: thumb ? thumb[1] : null,
    };
  });
}
