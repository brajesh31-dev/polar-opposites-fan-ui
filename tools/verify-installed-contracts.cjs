'use strict';
// Independent archive consumer gate. It never publishes, copies source runtime
// files into the consumer, fetches artwork, or modifies the original tests.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

const BASELINE = '2e453ac6520cd87127538ef2d0879210dc5ec337';
const TESTS_SHA256 = '2363dbde6d577cc38137f1b5c687915a920f3bf77a254ec8981219e72bb746e7';
const SCOPE = 'brajesh31-dev';
const REPO = 'brajesh31-dev/polar-opposites-fan-ui';
const HELD = ["two-voices-planner"];
const MODEL_SLUGS = ["booklet-folio-pairs","paper-contrast-proof","reading-column-balance","scrapbook-revision-proof"];
const STATIC_ONLY = process.argv.length === 3 && process.argv[2] === '--static';
assert.ok(process.argv.length === 2 || STATIC_ONLY, 'Only --static is supported');
const root = STATIC_ONLY && process.env.POLAR_SOURCE
  ? path.resolve(process.env.POLAR_SOURCE)
  : path.resolve(__dirname, '..');
const auditPath = STATIC_ONLY && process.env.POLAR_AUDIT
  ? path.resolve(process.env.POLAR_AUDIT)
  : path.join(root, 'tools/source-audit.json');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const readJSON = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const sorted = values => [...values].sort();
const safeSlug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const safeId = value => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_-]*$/.test(value);

function regularFile(file) {
  const st = fs.lstatSync(file);
  assert.ok(st.isFile() && !st.isSymbolicLink(), 'Not a regular file: ' + file);
  return fs.readFileSync(file);
}
function walk(dir, prefix = '') {
  const result = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = fs.lstatSync(p);
    assert.ok(!st.isSymbolicLink(), 'Installed symlink: ' + p);
    const key = prefix + name;
    if (st.isDirectory()) result.push(...walk(p, key + '/'));
    else { assert.ok(st.isFile(), 'Installed nonregular path: ' + p); result.push(key); }
  }
  return result;
}

function extractTests(catalog) {
  const file = path.join(root, 'tools/test-components.cjs');
  const bytes = regularFile(file);
  assert.equal(sha256(bytes), TESTS_SHA256, 'Original component test source changed; review static snapshot and hash before proceeding');
  const source = bytes.toString('utf8');
  const startMarker = 'const tests=[\n';
  const endMarker = '\n];\n(async()=>{';
  const start = source.indexOf(startMarker), end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, 'Cannot find exact reviewed test array bounds');
  assert.equal(source.lastIndexOf(startMarker), start);
  assert.equal(source.lastIndexOf(endMarker), end);
  const array = source.slice(start + 'const tests='.length, end + 2);
  assert.ok(array.startsWith('[\n') && array.endsWith('\n]'));
  assert.equal(sha256(Buffer.from(array)), '129c28e4fe2ed16449bc8f9b57d0ce8c5f07e2d2a0c9aa17b5825bb7dac43af6');
  // Static reviewed copy of only the 28 eligible original actions.
  // The source runner footer and held test bodies are never executed.
  const tests = [
{name:"outing-window",run:async(page,downloadFile)=>{assert.equal(await page.locator('#overlap').textContent(),'30 min shared');await page.locator('#c').fill('17:00');assert.equal(await page.locator('#overlap').textContent(),'0 min shared');}},
{name:"stationery-match",run:async(page,downloadFile)=>{assert.equal(await page.locator('#summary').textContent(),'TWO SHADES');await page.locator('#b').selectOption('Coral');assert.equal(await page.locator('#summary').textContent(),'SAME SHADE');}},
{name:"book-club-ideas",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.getByRole('button',{name:'Like Read a comic'}).click();assert.equal(await page.locator('#summary').textContent(),'1/1 LIKED');await page.getByRole('button',{name:'Remove Read a comic'}).click();assert.equal(await page.locator('#summary').textContent(),'0/0 LIKED');}},
{name:"snack-split",run:async(page,downloadFile)=>{await page.locator('#pieces').fill('23');await page.locator('#friends').fill('5');assert.equal(await page.locator('#summary').textContent(),'4 EACH');assert.equal(await page.locator('#remainder').textContent(),'3 left over');}},
{name:"talk-topic-deck",run:async(page,downloadFile)=>{await page.locator('#save').click();await page.locator('#next').click();await page.locator('#save').click();assert.equal(await page.locator('#summary').textContent(),'2 BOOKMARKS');await page.locator('#clear').click();assert.equal(await page.locator('#summary').textContent(),'0 BOOKMARKS');}},
{name:"friend-invitation",run:async(page,downloadFile)=>{await page.locator('#activity').fill('Park walk');await page.locator('#time').fill('17:30');assert.match(await page.locator('#invite').textContent(),/Park walk · 17:30/);}},
{name:"festival-timetable",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#name').fill('Music');await page.locator('#time').fill('13:00');await page.locator('#add').click();assert.match(await page.locator('#events .card').first().textContent(),/Music/);assert.equal(await page.locator('#summary').textContent(),'2 EVENTS');}},
{name:"study-session-mix",run:async(page,downloadFile)=>{assert.equal(await page.locator('#summary').textContent(),'15 MIN LEFT');await page.locator('#a').fill('75');assert.equal(await page.locator('#summary').textContent(),'30 MIN OVER');}},
{name:"stationery-checklist",run:async(page,downloadFile)=>{await page.getByRole('checkbox',{name:'Pencil'}).check();await page.locator('#add').click();assert.equal(await page.locator('#summary').textContent(),'1/4 READY');await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'0/4 READY');}},
{name:"supply-points",run:async(page,downloadFile)=>{assert.equal(await page.locator('#summary').textContent(),'12 LEFT');await page.locator('#a').fill('10');assert.equal(await page.locator('#summary').textContent(),'6 OVER');}},
{name:"friendly-seat-map",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Seat 1 open'}).click();assert.equal(await page.locator('#summary').textContent(),'5 OPEN');await page.locator('#rows').selectOption('3');assert.equal(await page.locator('#summary').textContent(),'8 OPEN');}},
{name:"library-return-slip",run:async(page,downloadFile)=>{assert.equal(await page.locator('#due').textContent(),'2026-07-24');await page.locator('#days').fill('30');assert.equal(await page.locator('#due').textContent(),'2026-08-09');}},
{name:"sticker-album",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Sticker cell 1 blank'}).press('Enter');assert.equal(await page.locator('#summary').textContent(),'1 STICKERS');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'0 STICKERS');}},
{name:"scrapbook-margin",run:async(page,downloadFile)=>{await page.locator('#x').fill('25');await page.locator('#y').fill('30');assert.equal(await page.locator('#summary').textContent(),'25 × 30 PX');assert.equal(await page.locator('#sheet').evaluate(x=>x.style.padding),'30px 25px');}},
{name:"comic-bubble",run:async(page,downloadFile)=>{await page.locator('#text').fill('Hello there');await page.locator('#shape').selectOption('Square');assert.equal(await page.locator('#summary').textContent(),'11 CHARS');assert.equal(await page.locator('#bubble').evaluate(x=>x.style.borderRadius),'0px');}},
{name:"collage-tiles",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Tile 1 blank'}).click();await page.locator('#color').selectOption('Teal');await page.getByRole('button',{name:'Tile 2 blank'}).click();assert.match(await page.locator('#summary').textContent(),/Coral: 1.*Teal: 1/);await page.locator('#clear').click();assert.match(await page.locator('#summary').textContent(),/Coral: 0/);}},
{name:"photo-frame-proof",run:async(page,downloadFile)=>{await page.locator('#width').fill('15');assert.equal(await page.locator('#summary').textContent(),'15 PX BORDER');assert.equal(await page.locator('#frame').evaluate(x=>x.style.borderWidth),'15px');}},
{name:"memory-index",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#title').fill('Book club');await page.locator('#date').fill('2026-07-01');await page.locator('#add').click();assert.match(await page.locator('#memories .card').first().textContent(),/Book club/);await page.getByRole('button',{name:'Remove Book club'}).click();assert.equal(await page.locator('#summary').textContent(),'1 MEMORIES');}},
{name:"friend-card-pairs",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Card 1',exact:true}).click();await page.getByRole('button',{name:'Card 6',exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'1/4 MATCHED');await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'0/4 MATCHED');}},
{name:"comic-sequence",run:async(page,downloadFile)=>{await page.locator('#check').click();assert.equal(await page.locator('#summary').textContent(),'TRY AGAIN');await page.getByRole('button',{name:'Up Hello'}).click();await page.getByRole('button',{name:'Up Read'}).click();await page.locator('#check').click();assert.equal(await page.locator('#summary').textContent(),'CORRECT');}},
{name:"postcard-type",run:async(page,downloadFile)=>{await page.locator('#size').fill('30');await page.locator('#align').selectOption('center');assert.equal(await page.locator('#summary').textContent(),'30 PX · CENTER');assert.equal(await page.locator('#postcard').evaluate(x=>x.style.textAlign),'center');}},
{name:"two-tone-print",run:async(page,downloadFile)=>{await page.locator('#angle').fill('180');assert.match(await page.locator('#code').textContent(),/180deg/);await page.locator('#a').fill('#112233');assert.match(await page.locator('#code').textContent(),/#112233/);}},
{name:"club-badge-maker",run:async(page,downloadFile)=>{await page.locator('#shape').selectOption('Diamond');await page.locator('#text').fill('ART');assert.equal(await page.locator('#summary').textContent(),'DIAMOND · ART');assert.equal(await page.locator('#badge polygon').count(),1);}},
{name:"scrapbook-chapter-tabs",run:async(page,downloadFile)=>{await page.locator('#add').click();assert.equal(await page.locator('#active').textContent(),'Festival');await page.locator('#remove').click();assert.equal(await page.locator('#summary').textContent(),'3 CHAPTERS');await page.getByRole('button',{name:'Books',exact:true}).click();assert.equal(await page.locator('#active').textContent(),'Books');}},
{name:"booklet-folio-pairs",run:async(page,downloadFile)=>{await page.locator('#pages').selectOption('12');assert.equal(await page.locator('#summary').textContent(),'3 SHEETS · 12 PAGES');assert.equal(await page.locator('#sheets article').count(),3);assert.equal(await page.locator('#sheets article').first().locator('p').first().textContent(),'FRONT 12 | 1');await page.locator('#pages').selectOption('4');assert.equal(await page.locator('#sheets article').count(),1);}},
{name:"reading-column-balance",run:async(page,downloadFile)=>{await page.locator('#count').fill('12');assert.equal(await page.locator('#summary').textContent(),'4 · 4 · 4 CARDS');assert.equal(await page.locator('#columns-view article span').count(),12);await page.locator('#columns').fill('4');assert.equal(await page.locator('#summary').textContent(),'3 · 3 · 3 · 3 CARDS');await page.locator('#count').fill('0');assert.equal(await page.locator('#columns-view article span').count(),0);}},
{name:"scrapbook-revision-proof",run:async(page,downloadFile)=>{await page.locator('#after').fill('Paper club reading day');assert.equal(await page.locator('#summary').textContent(),'0 ADDED · 0 REMOVED · 4 KEPT');await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'2 ADDED · 1 REMOVED · 3 KEPT');assert.equal(await page.locator('#diff .removed').textContent(),'REMOVED reading');}},
{name:"paper-contrast-proof",run:async(page,downloadFile)=>{await page.locator('#ink').fill('#000000');await page.locator('#paper').fill('#ffffff');assert.equal(await page.locator('#summary').textContent(),'21.00:1 CONTRAST');await page.locator('#swap').click();assert.equal(await page.locator('#summary').textContent(),'21.00:1 CONTRAST');assert.equal(await page.locator('#ink').inputValue(),'#ffffff');await page.locator('#paper').fill('#ffffff');assert.equal(await page.locator('#summary').textContent(),'1.00:1 CONTRAST');}}
  ];
  const reviewed = new Map();
  const originalLines=array.slice(2,-2).split('\n');
  assert.equal(originalLines.length,catalog.components.length);
  for (const line of originalLines) {
    const match=/^\{name:"([^"]+)",run:(async\(page,downloadFile\)=>\{.*\})\},?$/.exec(line);
    assert.ok(match,'Unexpected reviewed test declaration format');
    assert.ok(!reviewed.has(match[1]),'Duplicate original test');
    reviewed.set(match[1],match[2]);
  }
  assert.deepEqual([...reviewed.keys()],catalog.components.map(c=>c.slug));
  assert.equal(tests.length,28);
  assert.deepEqual(tests.map(t=>t.name),catalog.components.map(c=>c.slug).filter(slug=>!HELD.includes(slug)));
  for(const t of tests) {
    assert.deepEqual(sorted(Object.keys(t)),['name','run']);
    assert.equal(typeof t.run,'function');
    assert.equal(t.run.toString(),reviewed.get(t.name),'Static original test body differs: '+t.name);
  }
  return new Map(tests.map(t=>[t.name,t.run]));
}

function makeFixture(component, entry) {
  const { slug, script, style } = component;
  const original = regularFile(path.join(root, slug, component.entry)).toString('utf8');
  assert.equal((original.match(/<figure\b[\s\S]*?<\/figure>/gi) || []).length, 1,
    slug + ': exactly one original cover-art figure expected');
  // This ephemeral host fixture is not shipped, nor copied into any archive.
  // Preserve the actual existing controls and native input attributes; remove
  // art and fan branding outside the interactive mechanism.
  let html = original.replace(/<figure\b[\s\S]*?<\/figure>/gi, '');
  assert.equal((html.match(/<title>[\s\S]*?<\/title>/gi) || []).length, 1);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Installed browser contract: ' + slug + '</title>');
  assert.equal((html.match(/<header\b[^>]*>[\s\S]*?<\/header>/gi) || []).length, 1);
  html = html.replace(/(<header\b[^>]*>)[\s\S]*?<\/header>/i, '$1<span>INSTALLED CODE CONTRACT</span></header>');
  assert.equal((html.match(/<footer>[\s\S]*?<\/footer>/gi) || []).length, 1);
  html = html.replace(/<footer>[\s\S]*?<\/footer>/i, '<footer><span>LOCAL TEST FIXTURE / NO ARTWORK</span></footer>');
  const scriptURL = '/runtime/' + slug + '/' + script;
  const styleURL = '/runtime/' + slug + '/' + style;
  assert.equal(html.split('src="' + script + '"').length, 2);
  assert.equal(html.split('href="' + style + '"').length, 2);
  html = html.replace('src="' + script + '"', 'src="' + scriptURL + '"')
             .replace('href="' + style + '"', 'href="' + styleURL + '"');
  const modelURL=component.model?'/runtime/'+slug+'/model.js':null;
  if(modelURL){
    assert.equal(component.model,'model.js');
    assert.equal(html.split('src="model.js"').length,2);
    assert.ok(html.indexOf('src="model.js"') < html.indexOf('src="'+scriptURL+'"'),'Model must precede its dependent script');
    assert.ok(/<script defer src="model.js">/.test(html),'Model must preserve ordered defer');
    assert.ok(html.includes('<script defer src="'+scriptURL+'">'),'UI must preserve ordered defer');
    html=html.replace('src="model.js"','src="'+modelURL+'"');
  }
  assert.equal((html.match(/<script\b/gi) || []).length, modelURL?2:1);
  assert.equal((html.match(/<link\b/gi) || []).length, 1);
  assert.ok(!/<(?:img|picture|figure|audio|video|source|track|object|embed|iframe)\b/i.test(html),
    'Media remains in temporary fixture: ' + slug);
  assert.ok(!/\.webp\b|data:audio\//i.test(html), 'Excluded asset referenced: ' + slug);
  for (const field of entry.requiredDOM) {
    assert.ok(safeId(field.id), 'Unexpected native ID ' + field.id);
    const tag = (html.match(/<[a-z][^>]*>/gi) || []).filter(x => x.includes('id="' + field.id + '"'));
    assert.equal(tag.length, 1, slug + ': required native host ID missing or duplicated: ' + field.id);
    assert.equal(tag[0].match(/^<([a-z][a-z0-9-]*)/i)[1].toLowerCase(), field.element.toLowerCase(),
      slug + ': required native tag changed: ' + field.id);
  }
  return { html, scriptURL, styleURL, modelURL, fixtureURL: '/fixture/' + slug + '/index.html' };
}

function sourceAudit() {
  const audit = readJSON(auditPath), catalog = readJSON(path.join(root, 'catalog.json'));
  const libraryManifest=readJSON(path.join(root,'package.json'));
  assert.equal(libraryManifest.name,'@'+SCOPE+'/polar-opposites-fan-ui');
  assert.deepEqual(sorted(catalog.components.map(c=>c.slug)),sorted(libraryManifest.files.filter(slug=>safeSlug(slug)&&fs.existsSync(path.join(root,slug,'package.json')))));
  assert.equal(audit.schemaVersion, 1);
  assert.equal(audit.sourceBaseline, BASELINE);
  assert.equal(audit.repo, REPO);
  assert.equal(audit.version, '0.2.0');
  assert.equal(audit.umbrellaBaseName, 'polar-opposites-fan-ui');
  assert.equal(audit.currentControls, catalog.components.length);
  assert.equal(catalog.components.length, 29);
  const catalogEntries = new Map(catalog.components.map(c => [c.slug, c]));
  assert.equal(catalogEntries.size, catalog.components.length);
  assert.deepEqual(sorted(audit.held.map(x => x.slug)), HELD);
  assert.equal(audit.eligible.length,28);
  assert.deepEqual(sorted(catalog.components.filter(c=>c.model).map(c=>c.slug)),MODEL_SLUGS);
  const all = [...audit.eligible, ...audit.held];
  assert.equal(new Set(all.map(e => e.slug)).size, all.length);
  assert.deepEqual(sorted(all.map(e => e.slug)), sorted(catalogEntries.keys()));
  assert.equal(sha256(regularFile(path.join(root, 'LICENSE'))), audit.licenseSha256);
  for (const entry of all) {
    const c = catalogEntries.get(entry.slug);
    assert.ok(safeSlug(c.slug));
    assert.equal(c.entry, 'index.html');
    assert.equal(c.script, c.slug + '.js');
    assert.equal(c.style, c.slug + '.css');
    const expected = [c.slug + '/' + c.script, c.slug + '/' + c.style, c.slug + '/types/component.d.ts'];
    if(c.model){assert.equal(c.model,'model.js');expected.push(c.slug+'/model.js');}
    assert.deepEqual(sorted(Object.keys(entry.sourceFiles)), sorted(expected));
    for (const relative of expected) {
      assert.match(entry.sourceFiles[relative], /^[0-9a-f]{64}$/);
      assert.equal(sha256(regularFile(path.join(root, relative))), entry.sourceFiles[relative], 'Source audit mismatch: ' + relative);
    }
  }
  for (const entry of audit.eligible) {
    assert.equal(entry.baseName, 'polaropposites-' + entry.slug);
    assert.ok(safeSlug(entry.baseName));
    assert.ok(Array.isArray(entry.requiredDOM) && entry.requiredDOM.length > 0);
    assert.equal(new Set(entry.requiredDOM.map(f => f.id)).size, entry.requiredDOM.length);
  }
  for(const e of audit.eligible){
    const js=regularFile(path.join(root,e.slug,e.slug+'.js')).toString('utf8');
    assert.ok(!/\b(?:AudioContext|webkitAudioContext|speechSynthesis|SpeechSynthesisUtterance|new\s+Audio|HTMLAudioElement)\b|data:audio\//i.test(js),'Audio/speech runtime not permitted: '+e.slug);
  }
  const tests = extractTests(catalog);
  const fixtures = new Map(audit.eligible.map(entry => [entry.slug, makeFixture(catalogEntries.get(entry.slug), entry)]));
  return { audit, catalogEntries, tests, fixtures };
}

function installExact(work, archives, audit, baseName, entries, umbrella) {
  assert.ok(safeSlug(baseName));
  const archive = path.join(archives, 'github', SCOPE, 'archives', SCOPE + '-' + baseName + '-' + audit.version + '.tgz');
  assert.ok(fs.lstatSync(archive).isFile() && !fs.lstatSync(archive).isSymbolicLink(), 'Exact GitHub tarball required: ' + archive);
  const consumer = path.join(work, 'install-' + baseName);
  fs.mkdirSync(consumer);
  fs.writeFileSync(path.join(consumer,'package.json'), '{"name":"private-local-polaropposites-consumer","private":true,"version":"0.0.0"}\n');
  const result = spawnSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--no-save', archive], {
    cwd: consumer, encoding: 'utf8', timeout: 120000, maxBuffer: 4*1024*1024,
    env: {...process.env, npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',
      npm_config_update_notifier:'false',npm_config_cache:path.join(work,'npm-cache')}
  });
  assert.equal(result.status, 0, 'Offline install failed: ' + baseName + '\n' + (result.stderr || String(result.error || '')));
  const installed = path.join(consumer, 'node_modules', '@' + SCOPE, baseName);
  assert.equal(fs.realpathSync(installed), installed, 'Installed package must not redirect through symlink');
  const expectedFiles = ['LICENSE', 'NOTICE.md', 'README.md', 'package.json'];
  for (const e of entries) for (const src of Object.keys(e.sourceFiles))
    expectedFiles.push(umbrella ? src : src.slice(e.slug.length + 1));
  assert.deepEqual(sorted(walk(installed)), sorted(expectedFiles), 'Exact installed original-code allowlist: ' + baseName);
  const p = readJSON(path.join(installed,'package.json'));
  assert.equal(p.name, '@' + SCOPE + '/' + baseName);
  assert.equal(p.version, audit.version);
  assert.equal(p.license, 'MIT');
  assert.equal(p.publishConfig.registry, 'https://npm.pkg.github.com');
  assert.ok(!p.dependencies || Object.keys(p.dependencies).length === 0, 'Unexpected runtime dependencies');
  assert.equal(sha256(regularFile(path.join(installed,'LICENSE'))), audit.licenseSha256);
  return installed;
}

function exactRuntime(installed, entry, component, umbrella) {
  const data = {};
  for (const [src, expected] of Object.entries(entry.sourceFiles)) {
    const relative = umbrella ? src : src.slice(entry.slug.length + 1);
    const bytes = regularFile(path.join(installed, relative));
    assert.equal(sha256(bytes), expected, 'Installed source audit mismatch: ' + src);
    assert.deepEqual(bytes, regularFile(path.join(root, src)), 'Installed/source byte mismatch: ' + src);
    if (src.endsWith('/' + component.script)) data.script = bytes;
    else if (src.endsWith('/' + component.style)) data.style = bytes;
    else if (component.model && src.endsWith('/'+component.model)) data.model=bytes;
    else assert.ok(src.endsWith('/types/component.d.ts'), 'Unexpected audited path: ' + src);
  }
  assert.ok(data.script && data.style, 'Installed script and CSS required');
  assert.equal(Boolean(data.model),Boolean(component.model),'Exact model dependency presence: '+entry.slug);
  return data;
}

const listen = server => new Promise((resolve,reject) => {
  server.once('error',reject);server.listen(0,'127.0.0.1',resolve);
});
const close = server => new Promise(resolve => server.close(resolve));

async function exercise({audit,catalogEntries,tests,fixtures}) {
  const mode = process.env.POLAR_MODE, archiveRoot = process.env.POLAR_ARCHIVES;
  assert.ok(['individual','umbrella'].includes(mode), 'Set POLAR_MODE=individual or umbrella');
  assert.ok(archiveRoot, 'Set POLAR_ARCHIVES to approved archive output directory');
  const archives = path.resolve(archiveRoot);
  const work = fs.mkdtempSync(path.join(os.tmpdir(),'polaropposites-installed-'));
  let browser, server;
  try {
    // The request allowlist is built exclusively from bytes read from the
    // independently npm-installed packages; source is used only for comparison
    // and the temporary HTML host fixture. No source-directory serving occurs.
    const routes = new Map();
    const umbrella = mode === 'umbrella' ? installExact(work,archives,audit,audit.umbrellaBaseName,audit.eligible,true) : null;
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f = fixtures.get(entry.slug);
      const installed = umbrella || installExact(work,archives,audit,entry.baseName,[entry],false);
      const runtime = exactRuntime(installed, entry, c, Boolean(umbrella));
      routes.set(f.fixtureURL,{body:Buffer.from(f.html),type:'text/html; charset=utf-8'});
      routes.set(f.scriptURL,{body:runtime.script,type:'application/javascript; charset=utf-8'});
      routes.set(f.styleURL,{body:runtime.style,type:'text/css; charset=utf-8'});
      if(f.modelURL) routes.set(f.modelURL,{body:runtime.model,type:'application/javascript; charset=utf-8'});
    }
    assert.equal(routes.size, audit.eligible.length * 3 + MODEL_SLUGS.length, 'Every route must be unique');
    server = http.createServer((req,res) => {
      const target = routes.get(req.url);
      if (req.method !== 'GET' || !target) {res.writeHead(req.url === '/favicon.ico' ? 204 : 404);res.end();return;}
      res.writeHead(200,{'Content-Type':target.type,'Content-Length':target.body.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(target.body);
    });
    await listen(server);
    const origin = 'http://127.0.0.1:' + server.address().port;
    const { chromium } = require(process.env.PLAYWRIGHT_MODULE || path.resolve(__dirname,'test-runtime/node_modules/playwright'));
    browser = await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ?
      {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
    let browserCases=0, responseChecks=0;
    const failures=[];
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f=fixtures.get(entry.slug);
      const run = tests.get(entry.slug);
      for (const width of [930,390,320]) {
        const page = await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:false});
        const errors=[], unexpected=[];
        page.on('pageerror', error=>errors.push(error.message));
        const urls = new Set([origin+f.fixtureURL,origin+f.scriptURL,origin+f.styleURL,origin+'/favicon.ico']);
        if(f.modelURL) urls.add(origin+f.modelURL);
        await page.route('**/*',route=>{
          const url = route.request().url();
          if (urls.has(url) || url.startsWith('blob:'+origin+'/')) return route.continue();
          unexpected.push(url);
          return route.abort('blockedbyclient');
        });
        page.setDefaultTimeout(15000);
        try {
          const runtimeURLs=[f.scriptURL,f.styleURL,...(f.modelURL?[f.modelURL]:[])];
          const responses=await Promise.all([...runtimeURLs.map(url=>page.waitForResponse(r=>r.url()===origin+url)),page.goto(origin+f.fixtureURL,{waitUntil:'load'})]);
          for (const [index,route] of runtimeURLs.entries()) {
            const response=responses[index];
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),routes.get(route).body,'Actual browser response not installed archive bytes: '+route);
            responseChecks++;
          }
          const assets = await page.evaluate(()=>({
            scripts:[...document.querySelectorAll('script[src]')].map(e=>e.src),
            hasModel:typeof globalThis.PolarModel==='object',
            style:document.querySelector('link[rel=stylesheet]')?.href,
            stylesheets:[...document.styleSheets].map(s=>s.href),
            media:document.querySelectorAll('img,picture,figure,audio,video,iframe,object,embed').length
          }));
          assert.deepEqual(assets.scripts,[...(f.modelURL?[origin+f.modelURL]:[]),origin+f.scriptURL]);
          assert.equal(assets.hasModel,Boolean(f.modelURL),'Private isolated model loaded from installed package');
          assert.equal(assets.style,origin+f.styleURL);
          assert.ok(assets.stylesheets.includes(origin+f.styleURL),'Installed CSS did not load');
          assert.equal(assets.media,0,'Temporary browser fixture has excluded media');
          for (const field of entry.requiredDOM) {
            const el=page.locator('[id='+JSON.stringify(field.id)+']');
            assert.equal(await el.count(),1,'Required native element missing: '+field.id);
            assert.equal(await el.evaluate(e=>e.localName),field.element.toLowerCase());
          }
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Horizontal overflow at '+width);
          const downloadFile=async()=>{assert.fail('Exports are outside this installed behavioral gate');};
          await run(page,downloadFile);
          assert.deepEqual(errors,[],'Browser page errors');
          assert.deepEqual(unexpected,[],'Unexpected runtime request');
          browserCases++;
          console.log(mode,entry.slug,width,'PASS actual installed archive response bytes and original action contract');
        } catch(error) {
          failures.push(entry.slug+' '+width+': '+(error.stack||error.message));
          console.error(failures.at(-1));
        } finally {await page.close();}
      }
    }
    assert.equal(failures.length,0,failures.join('\n'));
    assert.equal(browserCases,audit.eligible.length*3);
    assert.equal(responseChecks,browserCases*2+MODEL_SLUGS.length*3);
    console.log(mode,browserCases,'installed browser cases;',audit.eligible.length*3+MODEL_SLUGS.length,'exact installed JS/CSS/type/model matches;',responseChecks,'exact browser JS/CSS/model response comparisons.');
  } finally {
    await browser?.close();
    if (server?.listening) await close(server);
    fs.rmSync(work,{recursive:true,force:true});
  }
}

try {
  const validated=sourceAudit();
  console.log('PASS exact source/test audit and private art-free host fixture construction:',validated.audit.eligible.length,'eligible; held:',validated.audit.held.map(e=>e.slug).join(', '));
  if (!STATIC_ONLY) exercise(validated).catch(error=>{console.error(error);process.exitCode=1;});
} catch(error) {console.error(error);process.exitCode=1;}

