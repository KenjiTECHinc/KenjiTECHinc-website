import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const postsDir = path.join(root, 'src', 'data', 'posts');
const siteUrl = 'https://www.achita-c.com';

const connectLinks = JSON.parse(
  fs.readFileSync(path.join(root, 'src', 'data', 'connect.json'), 'utf8'),
);
const projectYears = JSON.parse(
  fs.readFileSync(path.join(root, 'src', 'data', 'projects.json'), 'utf8'),
);

const displayNames = {
  Linkedin: 'LinkedIn',
  Github: 'GitHub',
};

function writeFile(relativePath, contents) {
  const filePath = path.join(publicDir, relativePath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, contents.endsWith('\n') ? contents : `${contents}\n`);
}

function readMetadata(source, fileName) {
  const match = source.match(/export const metadata = (\{[\s\S]*?\n\})/);
  if (!match) {
    throw new Error(`Blog metadata is missing in ${fileName}.`);
  }

  return new Function(`return ${match[1]}`)();
}

function formatDate(publishedAt) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${publishedAt}T00:00:00Z`));
}

function blogToMarkdown(source, metadata) {
  let body = source.replace(/\r\n/g, '\n');
  body = body.replace(/export const metadata = \{[\s\S]*?\n\}\s*/, '');
  body = body.replace(/\{metadata\.(\w+)\}/g, (_, key) => {
    const value = metadata[key];
    return value == null ? '' : String(value);
  });
  body = body.replace(/<div[\s\S]*?<\/div>\s*/g, '');
  body = body.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
  body = body.replace(/<br\s*\/?>/g, '');
  body = body.replace(
    /^(# .+)\n+(## .+)\n+/,
    `$1\n\n$2\n\n${formatDate(metadata.publishedAt)} · ${metadata.readMinutes} min read\n\n`,
  );
  body = body.replace(/\n{3,}/g, '\n\n');
  return `${body.trim()}\n`;
}

function loadPosts() {
  return fs.readdirSync(postsDir)
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      const source = fs.readFileSync(path.join(postsDir, fileName), 'utf8');
      const metadata = readMetadata(source, fileName);
      return {
        metadata,
        markdown: blogToMarkdown(source, metadata),
      };
    })
    .sort((a, b) => b.metadata.publishedAt.localeCompare(a.metadata.publishedAt));
}

function connectSection() {
  return connectLinks.map((link) => {
    const name = displayNames[link.name] ?? link.name;
    return `- [${name}](${link.url}): ${link.message}`;
  }).join('\n');
}

function buildLlmsTxt(posts) {
  const postLinks = posts.map((post) => {
    const { title, slug, tldr } = post.metadata;
    return `- [${title}](blog/${slug}.md): ${tldr}`;
  }).join('\n');

  return `# Achita Chitraphan

> Personal website of Achita Chitraphan (Kenji). It introduces Kenji, lists projects, and publishes occasional writing. Visitors can also talk to an on-site agent.

Base URL: ${siteUrl}/

Kenji also goes by Achita C. This site is a personal portfolio and playground, not product documentation. It does not publish llms-full.txt. The pages below are short enough to fetch individually.

## Pages

- [Home](index.md): Who Kenji is and how to connect
- [Projects](projects.md): Projects grouped by year, with short descriptions and repository links
- [Blogs](blogs.md): Index of posts
${postLinks}
- [Agent](agent.md): On-site chat for questions about Kenji and this site

## Connect

${connectSection()}
`;
}

function buildIndexMd() {
  return `# Achita Chitraphan

> Hi, I'm Kenji. This is my personal website.

Achita Chitraphan (Kenji) is the person behind this site. It is a personal portfolio and playground for projects, occasional writing, and an on-site chat agent. The site is under active development, so pages and features change over time.

## Connect

${connectSection()}

## On this site

- [Projects](${siteUrl}/projects.md): Work grouped by year, with repository links
- [Blogs](${siteUrl}/blogs.md): Writing, including notes on GitHub Education
- [Agent](${siteUrl}/agent.md): Interactive chat. Static facts live in the markdown pages above

HTML pages for visitors: ${siteUrl}/, ${siteUrl}/projects, ${siteUrl}/blogs, and ${siteUrl}/agent.
`;
}

function buildProjectsMd() {
  const years = projectYears.map((group) => {
    const projects = group.projects.map((project) => {
      const stack = project.techStack.join(', ');
      return `### ${project.title}

${project.description}

- Stack: ${stack}
- Repository: ${project.repoUrl}`;
    }).join('\n\n');

    return `## ${group.year}

${projects}`;
  }).join('\n\n');

  return `# Projects

> Software, machine learning, and course projects by Achita Chitraphan (Kenji).

${years}
`;
}

function buildBlogsMd(posts) {
  const entries = posts.map((post) => {
    const { title, subtitle, slug, publishedAt, readMinutes, tldr } = post.metadata;
    return `## ${title}

${subtitle}

- Published: ${formatDate(publishedAt)}
- Reading time: ${readMinutes} min
- Markdown: ${siteUrl}/blog/${slug}.md
- HTML: ${siteUrl}/blog/${slug}

${tldr}`;
  }).join('\n\n');

  return `# Blogs

> Writing by Achita Chitraphan (Kenji).

${entries}
`;
}

function buildAgentMd() {
  return `# Agent

> Interactive chat on Achita Chitraphan's personal website.

The page at ${siteUrl}/agent is a chat interface. It does not contain a static article. For facts about Kenji, projects, and writing, use these markdown pages:

- [Home](${siteUrl}/index.md)
- [Projects](${siteUrl}/projects.md)
- [Blogs](${siteUrl}/blogs.md)
- [llms.txt](${siteUrl}/llms.txt)
`;
}

function updateSitemap(posts) {
  const sitemapPath = path.join(publicDir, 'sitemap.xml');
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  const start = '<!-- llm-docs:start -->';
  const end = '<!-- llm-docs:end -->';
  if (!sitemap.includes(start) || !sitemap.includes(end)) {
    throw new Error('sitemap.xml is missing llm-docs markers.');
  }

  const urls = [
    ['/llms.txt', '2026-12-06', 'monthly', '0.5'],
    ['/index.md', '2026-12-06', 'monthly', '0.5'],
    ['/projects.md', '2026-12-06', 'weekly', '0.5'],
    ['/blogs.md', '2026-12-06', 'weekly', '0.5'],
    ...posts.map((post) => [`/blog/${post.metadata.slug}.md`, post.metadata.publishedAt, 'monthly', '0.6']),
    ['/agent.md', '2026-12-06', 'monthly', '0.3'],
  ];

  const block = urls.map(([loc, lastmod, changefreq, priority]) => `  <url>
    <loc>${siteUrl}${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`).join('\n');

  const next = sitemap.replace(
    new RegExp(`${start}[\\s\\S]*?${end}`),
    `${start}\n${block}\n  ${end}`,
  );
  fs.writeFileSync(sitemapPath, next);
}

const posts = loadPosts();

writeFile('llms.txt', buildLlmsTxt(posts));
writeFile('index.md', buildIndexMd());
writeFile('projects.md', buildProjectsMd());
writeFile('blogs.md', buildBlogsMd(posts));
writeFile('agent.md', buildAgentMd());

for (const post of posts) {
  writeFile(`blog/${post.metadata.slug}.md`, post.markdown);
}

updateSitemap(posts);
