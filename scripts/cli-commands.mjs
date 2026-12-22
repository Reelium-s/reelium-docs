// Writes the command table of docs/cli/commands.md and cli-contract.json from the program itself,
// so that no list of commands is kept by hand. It stops when a command has no Korean line below or
// a line has no command any more.
// usage: node scripts/cli-commands.mjs <reelium-cli program>
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const run = (...args) => JSON.parse(execFileSync(process.argv[2], args, { encoding: 'utf8', maxBuffer: 1 << 26 })).result;

const GROUPS = [
  ['백업', /^backup\./], ['작업 공간', /^workspace\./], ['작품', /^works\./], ['배우', /^performers\./], ['장르', /^genres\./],
  ['번역', /^translations\./], ['이미지', /^images\./], ['외부 참조', /^references\./], ['사용자 태그', /^tags\./],
  ['묶음 작업과 점검', /^(jobs|maintenance)\./], ['규격 확인', /^(version|schema\..+)$/]
];
const TEXT = {
  'backup.inspect': '백업 정보와 지원 여부를 봅니다. 내용은 검사하지 않습니다',
  'backup.verify': '백업의 모든 파일과 데이터베이스를 검사합니다',
  'backup.pack': '작업 공간으로 새 백업 ZIP을 만듭니다',
  'workspace.open': '백업을 새 폴더에 풉니다',
  'workspace.status': '편집 횟수(리비전)와 상태를 봅니다',
  'workspace.validate': '작업 공간 전체를 검사합니다',
  'workspace.diff': '연 백업과 달라진 항목을 봅니다',
  'works.list': '작품을 찾아 나열합니다',
  'works.get': '작품 하나를 자세히 봅니다',
  'works.update': '작품의 수집 원본이나 사용자값을 고칩니다',
  'performers.list': '배우를 찾아 나열합니다',
  'performers.get': '배우 하나를 자세히 봅니다',
  'performers.update': '배우의 이름과 프로필을 고칩니다',
  'performers.multilingual-names.update': '배우의 다른 언어 이름을 고칩니다',
  'performers.aliases.add': '별칭을 더합니다',
  'performers.aliases.delete': '이 작업 공간에서 더한 별칭을 지웁니다',
  'performers.external-ids.add': '외부 식별자를 더합니다',
  'performers.external-ids.delete': '이 작업 공간에서 더한 외부 식별자를 지웁니다',
  'genres.list': '장르를 나열합니다',
  'genres.get': '장르 하나를 봅니다',
  'translations.list': '번역의 상태와 원문을 나열합니다',
  'translations.get': '번역 하나를 봅니다',
  'translations.update': '번역을 등록하거나 교체합니다',
  'translations.delete': '번역을 지웁니다',
  'images.list': '작품이나 배우의 이미지 목록을 봅니다',
  'images.add': '내 PC의 이미지 파일을 더합니다',
  'images.set-primary': '커버, 포스터, 프로필로 쓸 이미지를 정합니다',
  'images.delete': '작품이나 배우에서 사용자가 더한 이미지를 뺍니다',
  'references.list': '외부 참조를 나열합니다',
  'references.get': '외부 참조 하나를 봅니다',
  'references.add': '외부 참조를 더합니다. 주소에 접속하지 않습니다',
  'references.update': '외부 참조의 주소, 이름, 메모를 고칩니다',
  'references.delete': '외부 참조를 지웁니다',
  'references.order': '외부 참조의 순서를 바꿉니다',
  'references.export': '첨부한 토렌트 파일을 새 파일로 꺼냅니다',
  'tags.list': '사용자 태그를 나열합니다',
  'tags.get': '사용자 태그 하나를 봅니다',
  'tags.apply': '작품에 태그를 붙이거나 떼고, 새 태그를 만듭니다',
  'tags.update': '태그의 이름, 색, 설명을 고칩니다',
  'tags.delete': '이 작업 공간에서 만든 태그를 지웁니다',
  'jobs.run': '여러 편집을 한 번에 적용합니다. 모두 되거나 아무것도 바뀌지 않습니다',
  'maintenance.inspect': '정비할 만한 곳을 찾아 알려 줍니다. 고치지 않습니다',
  'version': '버전과 지원하는 백업을 봅니다',
  'schema.list': '명령 목록을 봅니다',
  'schema.get': '명령 하나의 옵션, 필드, 입력 형식, 오류를 봅니다'
};

const about = run('version');
const names = run('schema', 'list').commands.map((c) => c.name);
const wrong = [...names.filter((n) => !TEXT[n]), ...Object.keys(TEXT).filter((n) => !names.includes(n)), ...names.filter((n) => GROUPS.filter(([, rx]) => rx.test(n)).length !== 1)];
if (wrong.length) throw new Error(`the program and the lines of this script differ: ${wrong.join(', ')}`);

let out = `<!-- made by scripts/cli-commands.mjs from reelium-cli ${about.version}: do not edit -->\n`;
for (const [title, rx] of GROUPS) {
  out += `\n### ${title}\n\n| 명령 | 하는 일과 옵션 |\n|---|---|\n`;
  for (const name of names.filter((n) => rx.test(n))) {
    const options = run('schema', 'get', name).options;
    const edits = options.some((o) => o.name === 'apply');
    const shown = options.filter((o) => !['dry-run', 'apply'].includes(o.name)).map((o) => (o.positional ? '`<명령>`' : o.required ? `\`--${o.name}\`` : `[\`--${o.name}\`]`));
    out += `| \`${name.replaceAll('.', ' ')}\` | ${TEXT[name]}<br>${[...shown, ...(edits ? ['`--dry-run` 또는 `--apply`'] : [])].join(' ') || '옵션 없음'} |\n`;
  }
}
fs.mkdirSync('docs/cli/parts', { recursive: true });
fs.writeFileSync('docs/cli/parts/commands.md', out);
const { backup_formats, database_schemas } = about.compatibility;
fs.writeFileSync('docs/.vitepress/cli-contract.json', `${JSON.stringify({ version: about.version, backup_formats, database_schemas, commands: names.length }, null, 2)}\n`);
console.log(`reelium-cli ${about.version}: ${names.length} commands`);
