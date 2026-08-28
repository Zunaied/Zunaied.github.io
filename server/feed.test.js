import test from 'node:test';
import assert from 'node:assert/strict';
import { parseFeed, stripTags, decodeEntities, allTagTexts } from './feed.js';

const FIXTURE = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title><![CDATA[Stories by Rafee]]></title>
  <item>
    <title><![CDATA[Deploy YoloV7 &amp; Triton]]></title>
    <link>https://medium.com/@zunaiedrafee/deploy-yolov7-abc123?source=rss-feed</link>
    <pubDate>Thu, 27 Mar 2025 09:22:34 GMT</pubDate>
    <category><![CDATA[devops]]></category>
    <category><![CDATA[mlops]]></category>
    <content:encoded><![CDATA[<figure><img src="https://cdn-images-1.medium.com/max/1024/0*abc.png" /></figure><p>Triton is an open-source platform for &quot;model serving&quot;.</p>]]></content:encoded>
  </item>
  <item>
    <title>Plain title without CDATA</title>
    <link>https://medium.com/@zunaiedrafee/plain-def456</link>
    <pubDate>not a real date</pubDate>
    <description><![CDATA[<p>No image in this one.</p>]]></description>
  </item>
</channel>
</rss>`;

test('parses both items', () => {
  assert.equal(parseFeed(FIXTURE).length, 2);
});

test('decodes entities in titles and unwraps CDATA', () => {
  const [first, second] = parseFeed(FIXTURE);
  assert.equal(first.title, 'Deploy YoloV7 & Triton');
  assert.equal(second.title, 'Plain title without CDATA');
});

test('strips tracking query strings off links', () => {
  assert.equal(
    parseFeed(FIXTURE)[0].link,
    'https://medium.com/@zunaiedrafee/deploy-yolov7-abc123'
  );
});

test('converts pubDate to ISO and tolerates an unparsable one', () => {
  const [first, second] = parseFeed(FIXTURE);
  assert.equal(first.isoDate, '2025-03-27T09:22:34.000Z');
  assert.equal(second.isoDate, null);
});

test('collects every category', () => {
  assert.deepEqual(parseFeed(FIXTURE)[0].categories, ['devops', 'mlops']);
});

test('lifts the first image as the thumbnail, null when there is none', () => {
  const [first, second] = parseFeed(FIXTURE);
  assert.equal(first.thumbnail, 'https://cdn-images-1.medium.com/max/1024/0*abc.png');
  assert.equal(second.thumbnail, null);
});

test('excerpt is plain text with entities decoded', () => {
  const [first] = parseFeed(FIXTURE);
  assert.equal(first.excerpt, 'Triton is an open-source platform for "model serving".');
  assert.ok(!first.excerpt.includes('<'));
});

test('excerpt is capped at 220 characters', () => {
  const long = FIXTURE.replace('Triton is an open-source platform', 'x'.repeat(400));
  assert.ok(parseFeed(long)[0].excerpt.length <= 220);
});

test('respects the maxPosts limit', () => {
  assert.equal(parseFeed(FIXTURE, 1).length, 1);
});

test('returns an empty array for junk input rather than throwing', () => {
  assert.deepEqual(parseFeed(''), []);
  assert.deepEqual(parseFeed('<html>not a feed</html>'), []);
});

test('stripTags collapses whitespace', () => {
  assert.equal(stripTags('<p>a</p>\n\n  <p>b</p>'), 'a b');
});

test('decodeEntities resolves &amp; last so &amp;lt; stays literal', () => {
  assert.equal(decodeEntities('&amp;lt;'), '&lt;');
});

test('allTagTexts returns [] when the tag is absent', () => {
  assert.deepEqual(allTagTexts('<item></item>', 'category'), []);
});
