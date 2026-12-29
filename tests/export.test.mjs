import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import matter from 'gray-matter';

const read = (file) => readFileSync(file, 'utf8');
const sitemap = read('out/sitemap.xml');

for (const [directory, route] of [['portfolios', 'portfolio'], ['posts', 'posts']]) {
  const source = 'src/content/' + directory;
  const list = read('out/' + route + '.html');
  const home = read('out/index.html');
  for (const file of readdirSync(source).filter((name) => name.endsWith('.mdx'))) {
    const { data } = matter(read(source + '/' + file));
    const slug = file.slice(0, -4);
    const path = '/' + route + '/' + slug;
    const published = !data.draft;
    const listed = published && !['kinoton', 'image-setakgi'].includes(slug);
    test(path, () => {
      assert.equal(existsSync('out' + path + '.html'), published);
      assert.equal(existsSync('out' + path + '.txt'), published);
      assert.equal(sitemap.includes(path + '</loc>'), published);
      assert.equal(list.includes('href="' + path + '"'), listed);
      if (!listed) assert.ok(!home.includes('href="' + path + '"'));
      if (published) {
        const html = read('out' + path + '.html');
        assert.equal(html.match(/<h1[ >]/g)?.length, 1);
      }
    });
  }
}

test('draft previews and working links', () => {
  const list = read('out/portfolio.html');
  assert.match(list, /하우스 헌터/);
  assert.match(list, /라스트리/);
  assert.match(list, /href="\/portfolio\/ply"/);
  assert.match(read('out/portfolio/ply.html'), /href="https:\/\/ply-browser.vercel.app"/);
  assert.match(read('out/portfolio/blog-analyzer.html'), /다붓과 <a href="\/portfolio\/viro">바이로<\/a>/);
  assert.match(read('out/portfolio/blog-cron-bot.html'), /class="flow"/);
});
