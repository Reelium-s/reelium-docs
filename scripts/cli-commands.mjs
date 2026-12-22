// Writes the command tables of the two cli/commands.md pages and cli-contract.json from the program itself,
// so that no list of commands is kept by hand. It stops when a command has no line below or
// a line has no command any more.
// usage: node scripts/cli-commands.mjs <reelium-cli program>
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const run = (...args) => JSON.parse(execFileSync(process.argv[2], args, { encoding: 'utf8', maxBuffer: 1 << 26 })).result;

const GROUPS = [
  [['백업', 'Backup'], /^backup\./], [['작업 공간', 'Workspace'], /^workspace\./], [['작품', 'Works'], /^works\./], [['배우', 'Performers'], /^performers\./], [['장르', 'Genres'], /^genres\./],
  [['번역', 'Translations'], /^translations\./], [['이미지', 'Images'], /^images\./], [['외부 참조', 'External references'], /^references\./], [['사용자 태그', 'User tags'], /^tags\./],
  [['묶음 작업과 점검', 'Jobs and inspection'], /^(jobs|maintenance)\./], [['규격 확인', 'Formats'], /^(version|schema\..+)$/]
];
const TEXT = {
  'backup.inspect': ['백업 정보와 지원 여부를 봅니다. 내용은 검사하지 않습니다', 'Shows what a backup is and whether it is supported. Does not check its contents'],
  'backup.verify': ['백업의 모든 파일과 데이터베이스를 검사합니다', 'Checks every file and the database of a backup'],
  'backup.pack': ['작업 공간으로 새 백업 ZIP을 만듭니다', 'Makes a new backup ZIP from a workspace'],
  'workspace.open': ['백업을 새 폴더에 풉니다', 'Unpacks a backup into a new folder'],
  'workspace.status': ['편집 횟수(리비전)와 상태를 봅니다', 'Shows the number of edits (revision) and the state'],
  'workspace.validate': ['작업 공간 전체를 검사합니다', 'Checks the whole workspace'],
  'workspace.diff': ['연 백업과 달라진 항목을 봅니다', 'Shows what differs from the backup that was opened'],
  'works.list': ['작품을 찾아 나열합니다', 'Finds and lists works'],
  'works.get': ['작품 하나를 자세히 봅니다', 'Shows one work in detail'],
  'works.update': ['작품의 수집 원본이나 사용자값을 고칩니다', 'Edits collected values or user values of works'],
  'performers.list': ['배우를 찾아 나열합니다', 'Finds and lists performers'],
  'performers.get': ['배우 하나를 자세히 봅니다', 'Shows one performer in detail'],
  'performers.update': ['배우의 이름과 프로필을 고칩니다', 'Edits names and profiles of performers'],
  'performers.multilingual-names.update': ['배우의 다른 언어 이름을 고칩니다', 'Edits names of performers in other languages'],
  'performers.aliases.add': ['별칭을 더합니다', 'Adds aliases'],
  'performers.aliases.delete': ['이 작업 공간에서 더한 별칭을 지웁니다', 'Deletes aliases added in this workspace'],
  'performers.external-ids.add': ['외부 식별자를 더합니다', 'Adds external IDs'],
  'performers.external-ids.delete': ['이 작업 공간에서 더한 외부 식별자를 지웁니다', 'Deletes external IDs added in this workspace'],
  'genres.list': ['장르를 나열합니다', 'Lists genres'],
  'genres.get': ['장르 하나를 봅니다', 'Shows one genre'],
  'translations.list': ['번역의 상태와 원문을 나열합니다', 'Lists translations with their status and original text'],
  'translations.get': ['번역 하나를 봅니다', 'Shows one translation'],
  'translations.update': ['번역을 등록하거나 교체합니다', 'Adds or replaces translations'],
  'translations.delete': ['번역을 지웁니다', 'Deletes translations'],
  'images.list': ['작품이나 배우의 이미지 목록을 봅니다', 'Lists the images of a work or performer'],
  'images.add': ['내 PC의 이미지 파일을 더합니다', 'Adds image files from your PC'],
  'images.set-primary': ['커버, 포스터, 프로필로 쓸 이미지를 정합니다', 'Chooses the image used as cover, poster or profile'],
  'images.delete': ['작품이나 배우에서 사용자가 더한 이미지를 뺍니다', 'Takes images the user added off a work or performer'],
  'references.list': ['외부 참조를 나열합니다', 'Lists external references'],
  'references.get': ['외부 참조 하나를 봅니다', 'Shows one external reference'],
  'references.add': ['외부 참조를 더합니다. 주소에 접속하지 않습니다', 'Adds external references. Does not open the address'],
  'references.update': ['외부 참조의 주소, 이름, 메모를 고칩니다', 'Edits the address, name and note of external references'],
  'references.delete': ['외부 참조를 지웁니다', 'Deletes external references'],
  'references.order': ['외부 참조의 순서를 바꿉니다', 'Changes the order of external references'],
  'references.export': ['첨부한 토렌트 파일을 새 파일로 꺼냅니다', 'Saves an attached torrent file as a new file'],
  'tags.list': ['사용자 태그를 나열합니다', 'Lists user tags'],
  'tags.get': ['사용자 태그 하나를 봅니다', 'Shows one user tag'],
  'tags.apply': ['작품에 태그를 붙이거나 떼고, 새 태그를 만듭니다', 'Attaches tags to works, takes them off, or creates new ones'],
  'tags.update': ['태그의 이름, 색, 설명을 고칩니다', 'Edits the name, color and description of tags'],
  'tags.delete': ['이 작업 공간에서 만든 태그를 지웁니다', 'Deletes tags created in this workspace'],
  'jobs.run': ['여러 편집을 한 번에 적용합니다. 모두 되거나 아무것도 바뀌지 않습니다', 'Applies several edits together. Either all of them or none'],
  'maintenance.inspect': ['정비할 만한 곳을 찾아 알려 줍니다. 고치지 않습니다', 'Finds and lists items worth a look. Changes nothing'],
  'version': ['버전과 지원하는 백업을 봅니다', 'Shows the version and the supported backups'],
  'schema.list': ['명령 목록을 봅니다', 'Lists the commands'],
  'schema.get': ['명령 하나의 옵션, 필드, 입력 형식, 오류를 봅니다', 'Shows the options, fields, input format and errors of one command']
};

const about = run('version');
const names = run('schema', 'list').commands.map((c) => c.name);
const wrong = [...names.filter((n) => !TEXT[n]), ...Object.keys(TEXT).filter((n) => !names.includes(n)), ...names.filter((n) => GROUPS.filter(([, rx]) => rx.test(n)).length !== 1)];
if (wrong.length) throw new Error(`the program and the lines of this script differ: ${wrong.join(', ')}`);

// the same table in Korean and in English
const WORDS = [
  { folder: 'docs/cli/parts', head: '| 명령 | 하는 일과 옵션 |', command: '명령', or: '또는', none: '옵션 없음' },
  { folder: 'docs/en/cli/parts', head: '| Command | What it does and its options |', command: 'command', or: 'or', none: 'No options' }
];
const optionsOf = Object.fromEntries(names.map((n) => [n, run('schema', 'get', n).options]));
WORDS.forEach((w, lang) => {
  let out = `<!-- made by scripts/cli-commands.mjs from reelium-cli ${about.version}: do not edit -->\n`;
  for (const [title, rx] of GROUPS) {
    out += `\n### ${title[lang]}\n\n${w.head}\n|---|---|\n`;
    for (const name of names.filter((n) => rx.test(n))) {
      const options = optionsOf[name];
      const edits = options.some((o) => o.name === 'apply');
      const shown = options.filter((o) => !['dry-run', 'apply'].includes(o.name)).map((o) => (o.positional ? `\`<${w.command}>\`` : o.required ? `\`--${o.name}\`` : `[\`--${o.name}\`]`));
      out += `| \`${name.replaceAll('.', ' ')}\` | ${TEXT[name][lang]}<br>${[...shown, ...(edits ? [`\`--dry-run\` ${w.or} \`--apply\``] : [])].join(' ') || w.none} |\n`;
    }
  }
  fs.mkdirSync(w.folder, { recursive: true });
  fs.writeFileSync(`${w.folder}/commands.md`, out);
});
const { backup_formats, database_schemas } = about.compatibility;
fs.writeFileSync('docs/.vitepress/cli-contract.json', `${JSON.stringify({ version: about.version, backup_formats, database_schemas, commands: names.length }, null, 2)}\n`);
console.log(`reelium-cli ${about.version}: ${names.length} commands`);
