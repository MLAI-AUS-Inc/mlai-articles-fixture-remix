// GitHub Pages needs a real index.html at each URL, even in Remix SPA mode.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const home = (process.env.PAGES_BASE_PATH || '').replace(/\/$/, '') + '/';
const blog = `${home}blog/`;
const output = 'build/client/blog';
const site = 'MLAI framework sandbox';

function escape(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function date(day) {
  const label = new Date(day).toLocaleDateString('en-AU', {dateStyle: 'long', timeZone: 'UTC'});
  return `<time datetime="${day}">${label}</time>`;
}

function page(title, content, meta = '') {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
${meta}
<style>
  body { max-width: 42rem; overflow-wrap: anywhere; }
  article { line-height: 1.5; }
  h1, h2, h3 { line-height: 1.2; }
  img { display: block; max-width: 100%; height: auto; }
  figure { margin: 1em 0; }
  figcaption { font-style: italic; }
  .byline { display: flex; align-items: center; gap: .75em; }
  pre { white-space: pre-wrap; background: #f5f5f5; padding: 1em; }
  table { display: block; overflow-x: auto; overflow-wrap: normal; border-collapse: collapse; }
  th, td { text-align: left; vertical-align: top; padding: .4em; border: 1px solid #ccc; }
</style>
</head>
<body>
<nav><a href="${home}">${site}</a>${meta ? ` / <a href="${blog}">Blog</a>` : ''}</nav>
<main>${content}</main>
</body>
</html>`;
}

function articlePage(post, body) {
  const {title, seoTitle, description, author, main, updated, slug} = post;
  const url = `https://mlai-aus-inc.github.io${blog}${slug}/`;
  const meta = `<meta name="description" content="${escape(description)}">
<meta property="og:type" content="article">
<meta property="og:title" content="${escape(seoTitle || title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${url}">
${main ? `<meta property="og:image" content="${escape(new URL(main.url, url).href)}">
<meta property="og:image:alt" content="${escape(main.alt)}">` : ''}`;

  const name = escape(author.name);
  const by = author.link ? `<a href="${escape(author.link)}">${name}</a>` : name;
  const content = `<article>
<h1>${escape(title)}</h1>
<p>${escape(description)}</p>
<p class="byline">
  ${author.picture ? `<img width="48" src="${escape(author.picture)}" alt="">` : ''}
  <span>By ${by}${author.role ? `, ${escape(author.role)}` : ''}<br>
  ${date(post.date)}${updated ? ` (updated ${date(updated)})` : ''}</span>
</p>
${main ? `<figure>
  <img src="${escape(main.url)}" alt="${escape(main.alt)}" width="${main.width}" height="${main.height}">
  ${main.caption ? `<figcaption>${escape(main.caption)}</figcaption>` : ''}
</figure>` : ''}
${body}
${author.bio ? `<footer><hr><p>${escape(author.bio)}</p></footer>` : ''}
</article>`;
  return page(seoTitle || title, content, meta);
}

mkdirSync(output, {recursive: true});
const posts = [];
for (const slug of readdirSync('blog')) {
  const source = `blog/${slug}`;
  if (!existsSync(`${source}/article.json`)) continue;
  const dest = `${output}/${slug}`;
  const post = JSON.parse(readFileSync(`${source}/article.json`, 'utf8'));
  post.slug = slug;
  posts.push(post);
  mkdirSync(dest, {recursive: true});
  for (const folder of ['images', 'files']) {
    if (existsSync(`${source}/${folder}`)) cpSync(`${source}/${folder}`, `${dest}/${folder}`, {recursive: true});
  }
  const body = readFileSync(`${source}/body.html`, 'utf8');
  writeFileSync(`${dest}/index.html`, articlePage(post, body));
}

posts.sort((a, b) => b.date.localeCompare(a.date));
const list = posts.map(post => `<article>
<h2><a href="${blog}${post.slug}/">${escape(post.title)}</a></h2>
${date(post.date)}
<p>${escape(post.description)}</p>
</article>`).join('\n');
writeFileSync(`${output}/index.html`, page(`Blog | ${site}`, `<h1>Blog</h1>${list || '<p>No articles yet.</p>'}`));
