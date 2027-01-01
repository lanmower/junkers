import{WeakMap,WeakSet}from"../../../spawn/core/weak.mjs";import{drop as $drop,module as $module}from"../../../spawn/core/world.mjs";import{run as $run}from"../../../spawn/core/run.mjs";import*as $m from"./guard.js";$run.rule=3;


import { hex8 } from "../light/oklab.mjs";
import { TALL } from "./outline.js";
import { MATTERS } from "../matter/matter.js";
import { CALLED, plain, WEARS } from "./names.js";
import { skinDrawn } from "./skintone.js";
import { APART, SHORT, toneGap } from "./aside.js";
export const knows = { headless: (t) => hidesHead(t), placeOf: (a) => a.on ?? "hips", modest: (like) => like, shoe: () => null };

export const SKINTONE = "#c98f6b", HAIRTONE = "#3a2a20", CLOTHTONE = "#d8d8d8";
export const LEVELS = { top: TALL, brow: 1.61, chin: 1.5, neck: 1.41, collar: 1.375, shoulder: 1.36, chest: 1.24, ribs: 1.12, waist: 1.02, hip: 0.9, crotch: 0.8, thigh: 0.66, knee: 0.5, calf: 0.3, ankle: 0.11, floor: 0.02 };

const NAMED = { white: '#f4f2ec', black: '#1b1b1f', red: '#d23a34', green: '#3f9b4b', blue: '#2f6fd0', yellow: '#f2c632', orange: '#f07f1e', purple: '#7a49b8', pink: '#f08ab0', brown: '#7a4a2c', grey: '#8a8d93', gray: '#8a8d93', teal: '#1f9d93', navy: '#22305a', cream: '#f1e6c8', gold: '#d9a93a', silver: '#b9c0c8' };

export function tone8(t) {
  if (Array.isArray(t)) return typeof t[0] === 'number' && typeof t[1] === 'number' && typeof t[2] === 'number' ? [t[0] | 0, t[1] | 0, t[2] | 0] : null;
  if (typeof t !== 'string') return null; if (Object.hasOwn(NAMED, t)) t = NAMED[t];
  return hex8(t);
}
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const hex = (c) => '#' + c.map((x) => clamp(Math.round(x), 0, 255).toString(16).padStart(2, '0')).join('');




const GROWN_BUILDS = ['stocky', 'heavy', 'brute', 'giant', 'dwarf'];
const COUNTS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TWENTY = `twenty(?:[\\s-](?:${COUNTS.slice(1, 10).join('|')}))?`, COUNT = `(?<!(?:thir|for|fif|six|seven|eigh|nine)ty-|nte-|ingt-)(\\d{1,3}|${COUNTS.join('|')}|${TWENTY})`, FEW = `(\\d{1,3}|${COUNTS.slice(3).join('|')}|${TWENTY})`, NUMBER = new RegExp(`\\d|twenty|${COUNTS.join('|')}`, 'i');


const TENS = '(?:twen|thir|for|fif|six|seven|eigh|nine)ty', NUM = `(?<!\\b(?:years?|yrs?)(?:\\s+old)?\\s*,?\\s*(?:(?:and|&)\\s*)?)\\b(?:\\d{1,3}(?:\\.\\d+)?|(?:${TENS}[\\s-]?)?(?:${COUNTS.slice(1).join('|')})|${TENS}|hundred)(?:\\s*(?:-|\\u2013|to|or)\\s*\\d{1,3})?[\\s-]*(?:(?:and a half|1\\/2)[\\s-]*)?`, SPAN = '(?:days?|weeks?|fortnights?|months?|(?<=\\d\\s?)(?:wks?|mths?|mos?)|mois|meses|mesi|monate?n?|maanden|semanas?|semaines?|wochen)', OLDTHING = '(?:beard|stubble|whiskers?|mou?stache|goatee|scar|wound|bruise|stitches|stain|bread|loaf|coffee|meat|newspaper|grudge|hangover|tattoo)s?', PET = '(?:animal|beast|pet|pup|pupp(?:y|ie)|dog|hound|cat|kitten|kittie|lamb|sheep|goat|calf|cow|foal|colt|filly|horse|pony|donkey|pig|piglet|rabbit|bunny|hamster|mouse|ferret|fox|cub|wolf|bear|monkey|chick|chicken|duck|duckling|goose|gosling|owl|owlet|hawk|falcon|eagle|raven|crow|parrot|bird|snake|lizard|turtle|dragon|hatchling|plant|seedling)s?';
const SPANS = new RegExp([`(?<!\\b${OLDTHING}\\s*,?\\s+(?:(?:is|are|was|were|only|just|about|some|at least)\\s+)*)(?:(?:${NUM}|\\b(?:an?|few|several|some|couple(?: of)?)\\s+)${SPAN}[\\s-]*(?:olds?|of age|young|alt)|\\b(?:day|week|month)s?-olds?)\\b(?!\\s+(?:(?:gr[ae]y|white|black|dark|red|brown|rough|thick|patchy|scruffy|deep|stale)\\s+)?${OLDTHING}\\b)(?!(?<=\\b(?:with|and|has|have|holds?|holding|carr(?:y|ies|ying)|walk(?:s|ing)|feed(?:s|ing)|lead(?:s|ing)|of|her|his|their|my|whose)\\s+[^,.;:!?]{0,32})\\s+(?:[a-z]+\\s+)?${PET}\\b)`, `\\b(?:age[ds]?:?\\s*(?:of\\s*)?|turn(?:s|ed|ing)\\s+)(?:${NUM}|(?:an?|a few|several)\\s+)${SPAN}\\b(?!\\s+ago\\b)`,
  ...[`(?:^|[,(:;/\\u2013\\u2014])\\s*`, `\\b(?:she|he|they|it|i)(?:\\s+(?:is|am|are|was)|['\\u2019](?:s|m|re))\\s+(?:(?:only|just|about|almost|nearly|barely)\\s+)?`, `\\b(?:girl|boy|lass|lad|m[ae]n|wom[ae]n|lady|person|human|someone|somebody|creature|being|little one)\\s+of\\s+(?:(?:only|just|about|almost|nearly|barely)\\s+)?`].map((b) => `(?<=${b})${NUM}${SPAN}(?=\\s*(?:$|[,.;:!?)\\]/]|(?:now|today|who)\\b))`)].join('|'), 'gi'), SPANNED = /day|week|fortnight|month|\d\s?(?:wk|mth|mo)|mois|mes[ei]|monat|maand|seman|semain|woche/i;
const inYears = (s) => (!SPANNED.test(s) ? s : s.replace(SPANS, (all) => ` aged ${Math.max(1, Math.round((parseFloat(/\d+(?:\.\d+)?(?=[^\d]*$)/.exec(all)?.[0] ?? 12) || 12) / (/mo|mes|maa|mth/i.test(all) ? 12 : 999)))} `));
const AGES = new RegExp(`(?:,\\s*|\\bof\\s+|\\bis\\s+)${FEW}\\b(?=\\s*(?:$|[,.;:!?)]|-?\\s*(?:with|in|who|and|or|from|on|at|has|years?|yrs?|yo|winters?|summers?)\\b))|\\baged?\\s+${COUNT}\\b|\\b${COUNT}[\\s-]*(?:(?:years?|yrs?|winters?|summers?)[\\s-]*(?:olds?|of age|young|girl|boy|child|kid)|yo)\\b`, 'gi');
const OTHERS = /\b(?:mother|father|mom|mum|mama|dad|papa|parent|guardian|nanny|teacher|nurse|doctor|aunt|uncle|grand(?:mother|father|ma|pa|parent))s?\s+(?:of|to|for|with)\s+(?:(?:[a-z0-9-]+\s+){0,3}?(?:kids?|child(?:ren)?|bab(?:y|ies)|twins)|(?:two|three|four|five|six|seven|eight|nine|ten|\d{1,2}))(?!\w)/gi;
const ONLY = /\b(?:(?:little|tiny|wee|small) (?:girl|boy|lass|lad)s?|toddlers?|infants?|school ?(?:girl|boy|child|kid)s?|school(?:children|kids)|pre-?teens?|tweens?|underage|loli(?:ta|con)?|shota)(?!\w)/i;
const YOUNG = /\b(?:young (?:girl|boy|lass|lad)s?|child(?:ren)?|kids?(?![\s-](?:gloves?|leather))|bab(?:y|ies)(?![\s-](?:blue|pink|yellow|green|powder|bangs|hairs?))|school ?uniforms?|(?<=\b(?:an?|the|school|my|your|his|her|their)\s)pupil|pupils? (?:at|in|of) (?:[a-z]+ ){0,3}(?:school|class|academy)|teens?|teenage[a-z]*|minors?(?!\s(?:noble|god|goddess|deity|demon|spirit|lord|lady|royal|official))|(?:high|middle|elementary|primary|grade|nursery)[ -]school(?!\s(?:teacher|principal|coach|nurse|janitor))[a-z]*|kindergarten(?!\s(?:teacher|nurse))[a-z]*)(?!\w)/i;
const saidOf = (t) => [t.says, t.name].filter((x) => typeof x === 'string').join(', ').replace(OTHERS, ' '); function agesIn(said) { const s = inYears(said); return (NUMBER.test(s) ? [...s.matchAll(AGES)] : []).map((m) => { const w = (m[1] ?? m[2] ?? m[3]).toLowerCase(), n = COUNTS.indexOf(w); return n >= 0 ? n : Number(w); }); }

function youngIn(t) { const s = saidOf(t), ages = agesIn(s), young = ages.filter((a) => a < 18); return young.length ? Math.max(1, Math.min(...young)) : ONLY.test(s) || (!ages.length && YOUNG.test(s)) ? 12 : 0; }

const BIGHEAD = 1.15, SMALL = 1.45, headSize = (t) => Number(t.body?.head ?? 1) * Math.sqrt(Number(t.head?.wide ?? 1) * Number(t.head?.long ?? 1));


const aThing = (x) => typeof x === 'object' && x !== null && !Array.isArray(x), listOf = (x) => (Array.isArray(x) ? x : []), empty = (x) => Array.isArray(x) && !x.length, reworn = (t, as) => (!Array.isArray(t?.wear) ? t : { ...t, wear: t.wear.map(as) });
export const leftOf = (was, is) => (is.length || empty(was) ? is : undefined);

const READ = Object.defineProperty(new Set(), 'toJSON', { value: () => undefined }), isRead = (P) => P?.by instanceof Set, textIn = (said) => (isRead(said) ? said.raw ?? said : said ?? {});
export function childish(said) {
  const t = textIn(said), tall = Number(t.body?.tall ?? TALL), age = Number(t.face?.age ?? 0), b = t.body?.build, builds = typeof b === 'string' ? [b] : Array.isArray(b) ? b : aThing(b) ? Object.keys(b) : [];
  if ((age > 0 && age < 18) || youngIn(t)) return true;
  if (aThing(t.beard) || builds.some((w) => GROWN_BUILDS.includes(w))) return false;
  return headSize(t) > BIGHEAD && tall < SMALL ? true : !(age >= 18) && tall < 1.35;
}

export const SKINS = ['#f6d7c0', '#f0c9a8', '#e6b78f', '#d9a37a', SKINTONE, '#b47a55', '#99623f', '#7b4a2e', '#5e3722', '#44281a'];
const SKINSTEP = 50, WARMSTEP = 30;
const rgbOf = (c) => (typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c) ? tone8(c) : null);
export function nearTone(a, b) { const p = rgbOf(a), q = rgbOf(b); return p !== null && q !== null && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 1.5 * SKINSTEP && Math.abs(p[0] - p[2] - q[0] + q[2]) < WARMSTEP; }

const HERSELF = 'wom[ae]n|lad(?:y|ies)|brides?|widows?|queens?|madams?|matrons?|businesswom[ae]n', SHE = `${HERSELF}|mothers?|moms?|mums?|wi(?:fe|ves)|grandmothers?|grandmas?|grann(?:y|ies)|aunts?`, HE = 'm[ae]n|gentlem[ae]n|fathers?|dads?|husbands?|grooms?|widowers?|grandfathers?|grandpas?|kings?|uncles?|businessm[ae]n';
const BODYCLOTH = ['top', 'skirt', 'legs'], GROWNWORD = new RegExp(`(?<!\\b(?:young|little|tiny|small|baby|teen|teenage)\\s)\\b(?:${SHE}|${HE}|adults?|grown(?:-?ups?)?|grandparents?|seniors?|elderly)(?!\\w)`, 'i');
const hidesHead = (t) => listOf(t.hide).includes('head');

const names = (like) => typeof like === 'string' && /[a-z0-9]/.test(like.replace(/^modest\b[ -]*/i, '').toLowerCase());





const NTH = ['zeroth', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth'];


const ENDS = "(?=\\s*(?:$|[,.;:!?)\\]|/\\u2013\\u2014]|-(?![a-z])|-(?:ish|odd|plus|something|almost|nearly|aar|lat)\\b|-?(?:with|who|(?<!\\d:\\d\\s)but|going|really|beside|though|today|now|old|years?|yrs?|yo|y\\/o|ans|anos|jahre?)\\b))";
const UNIT = '(?![\\s-]*(?:cm|mm|m|km|kg|g|lbs?|ft|feet|foot|inch(?:es)?|meters?|metres?|percent|%)\\b)', YEARS = "(?:years?|yrs?|year|yo|y\\s?[\\/.]\\s?o|ans|anos|jahr|jaar|jarig|anni|let|[\\u5c81\\u6b72\\u6b73\\u624d\\uc0b4]|\\u043b\\u0435\\u0442|\\u0433\\u043e\\u0434|\\u0440\\u043e\\u043a)";

const FIRST = '^\\s*(?!(?:one|1)\\b|\\d+\\s*[.):/])';
const MORE_AGES = new RegExp(`(?<!\\b(?:for|over|after|last|past|within|about)\\s)\\b${COUNT}[\\s-]*(?:and a half\\s*|1\\/2\\s*)?(?:${YEARS}|[fm]\\b)|(?:\\bage[ds]?:?\\s*(?:of\\s*)?|\\bturn(?:s|ed|ing)\\s+)${COUNT}\\b${UNIT}|(?:${FIRST}|[,(:;/\\u2013\\u2014-]\\s*|\\bof\\s+|\\bis\\s+|\\b[fm]\\s*)${COUNT}\\b${UNIT}${ENDS}`, 'gi'),
   GROWNAGE = new RegExp(`\\b(?:${TENS}|1[89]|[2-9]\\d|[1-9]\\d{2,}|[1-9]\\d{0,2}(?:,\\d{3})+|hundreds?|thousands?|millions?|centur(?:y|ies)|millenni(?:um|a))\\b`, 'i'), BESIDE = new RegExp(`(?:${FIRST}|[,;(]\\s*|\\b(?:but|or|not|rather|really|actually|just|only|about|barely|looks|is)\\s+(?!one\\b))${COUNT}\\b${UNIT}(?=\\s*(?:$|[,;:!?)\\]]|\\.(?!\\d)|(?:but|and|or|going|really|beside|looks?|who|in)\\b))`, 'gi'), BIRTHDAY = new RegExp(`\\b(${NTH.join('|')}|\\d{1,2}(?:st|nd|rd|th))[\\s-]+(?:birthday|b-?day)`, 'gi');
 const LOOKED = new RegExp(`\\b(?:looks|(?<=(?:\\b(?:i|we|you|they|who|that|to|me|him|her|them|us|would|should|could|might|may|must|can|will|do|does|did|not|still|always|really|actually|only|just)|n['\\u2019]t)\\s+)look|looking|appears?|appearing|seems?|seeming|pass(?:es|ing)?\\s+for)\\s+(?:(?:to\\s+be|like|as\\s+(?:if|though)|(?:s?he|it)(?:['\\u2019]s|\\s+is)|they(?:['\\u2019]re|\\s+are)|about|around|only|just|barely|maybe|roughly|all\\s+of|no\\s+(?:older|more)\\s+than|an?)\\s+)*(?!one\\b)${COUNT}\\b${UNIT}(?=\\s*(?:$|[,;:!?)\\]]|\\.(?!\\d)|(?:but|and|or|going|really|beside|looks?|who|in|at|though|despite|while|with)\\b))`, 'gi');
const GIRLS = "(?:girl|girlie|boy|boi|grl|lass|lassie|lad|laddie|gal|chica|chico|fille|garcon|ragazza|ragazzo|junge|madchen)", STUDENTS = "(?:student|cheer-?leader|cheer (?:captain|squad|girl))";
const OWN_AGE = (who) => new RegExp(`\\b${who}s?\\s*(?:,|\\(|:|aged|of|who is|is)?\\s*(?:aged\\s*|of\\s*)?${COUNT}\\b(?!\\s*(?:years?|yrs?)\\s+(?!old\\b|of age\\b|young\\b))${UNIT}(?=\\s*(?:$|[,.;:)!?|\\u2013\\u2014-]|years?\\b|yrs?\\b|yo\\b|y\\/o|and\\b|with\\b|in\\b|on\\b|at\\b|who\\b|from\\b))|\\b${COUNT}[\\s-]*${YEARS}(?:[\\s-]*old)?[\\s,]+(?:[a-z'-]+[\\s,]+)?${who}s?\\b(?!['\\u2019])`, 'gi'), WHO = (who) => new RegExp(`\\b${who}s?(?!\\w)`, 'i');
const OWN_GIRL = OWN_AGE(GIRLS), OWN_STUDENT = OWN_AGE(STUDENTS), GIRL = WHO(GIRLS), STUDENT = WHO(STUDENTS), WHOM = new RegExp(GIRLS + '|' + STUDENTS, 'i');

const WIDER = /\b(?:child(?:hood|like)|childs|chldr?e?n?|childern|kidd(?:o|ie|y|ies|os)|tots?|babe in arms|newborns?|youngsters?|youths?|juveniles?|adolescen(?:t|ts|ce)|(?:pre-?)?pubescent|teen-?age[a-z]*|tee?na?gers?|under-?aged?|jail ?bait|lolis|lolicon|shotacon|(?<!\b(?:slit|slitted|dilated|round|cat|goat|glowing|red|black|white|gold|golden|narrow|wide|big|huge|tiny|vertical|blue|green|no)[\s-])pupils?|schoolers?|s[ck]?h?ool[ -]?(?:girl|boy|kid|child|mate|uniform|age|day|bus|bag)[a-z]*|(?:high|middle|elementary|primary|grade|grammar|nursery|junior|secondary|boarding|pre)[ -]?s[ck]?h?ool[a-z]*(?!\s(?:teacher|principal|coach|nurse|janitor|counsel|librarian|graduate))|kindergart[a-z]*|pre-?k|freshm[ae]n|sophomores?|graders?|(?:\d{1,2}(?:st|nd|rd|th)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth)[ -]grade[a-z]*|prom (?:queen|king|night|date)|quincea[a-z]*|sweet (?:sixteen|16)|b[a]r ?mitzvah|bat ?mitzvah|seifuku|sailor (?:fuku|uniform)|gakuran|joshi ?k(?:ou?|oo)sei|daughters?|sons?|nieces?|nephews?|grand(?:child|children|daughter|daughters|son|sons|kid|kids)|(?:little|lil|younger|baby|kid|tiny|wee|young|small)(?: [a-z]+)? (?:sister|brother|sis|bro|girl|boy|lass|lad|princess|ballerina)s?|(?:little|lil|baby|wee|young)(?: [a-z]+)? ones?|(?<!\ban? )(?:younger|kid|tiny|small)(?: [a-z]+)? one(?!s)|orphans?|urchins?|(?:girl|boy|cub|brownie) ?scouts?|(?:under|below|barely|almost|nearly|not (?:yet|even)) (?:18|eighteen|legal|an? adult|grown)|first communion|ni\u00f1[ao]s?|nin[ao]s|(?<=\b(?:una?|unos|unas|el|la|los|las|mi|mis|su|sus|tu|tus|est[ae]|es[ae]|pobre|otr[ao]|buen[ao]?) )nin[ao]|nin[ao](?= (?:bonit[ao]|lind[ao]|chiquit[ao]|hermos[ao]|guap[ao]|dulce)\b)|chiquill[ao]s?|menin[ao]s?|criancas?|garot[ao]s?|enfants?|fillettes?|ecoliere?s?|colegial[ae]?s?|kinder|schulerin(?:nen)?|bambin[aoie]|ragazzin[aoei]|devochka|malchik|bimb[ae]|nin[ai]t[ao]s?|garotinh[ao]s?|menininh[ao]s?|novinh[ao]s?|kindje|kindchen|kleinkind(?:er)?|tykes?|younglings?|tween(?:ager|ie)s?|kid-?like|kodomo|imouto|otouto|dziewczynk[aiu]|chlopczyk|chlopiec|born (?:in )?20(?:09|[1-9]\d))(?!\w)|(?<![\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d\u5341\u767e])(?:\u5341[\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03]?|[\u4e00\u4e8c\u4e09\u56db\u4e94\u516d\u4e03\u516b\u4e5d])[\u5c81\u6b72\u6b73\u624d]|\u5c11\u5973|\u5e7c|\u5c0f\u5973\u5b69|\u5c0f\u7537\u5b69|\u5c0f\u5b69|\u513f\u7ae5|\u5152\u7ae5|\u841d\u8389|\u863f\u8389|\u6b63\u592a|\u5973\u5b50\u9ad8|\u5b66\u751f|\u9ad8\u6821\u751f|\u5b50\u4f9b|\u5b50\u3069\u3082|\u7537\u306e\u5b50|\u5973\u306e\u5b50|\u30ed\u30ea|\u30b7\u30e7\u30bf|\uc18c\ub140|\uc18c\ub144|\uc5ec\uace0|\uc5ec\uc911|\ud559\uc0dd|\uc5b4\ub9b0\uc774|\uc544\uc774|\u0434\u0435\u0432\u043e\u0447\u043a|\u0434\u0435\u0432\u0447\u043e\u043d\u043a|\u043c\u0430\u043b\u044c\u0447\u0438\u043a|\u0440\u0435\u0431[\u0435\u0451]\u043d|\u0448\u043a\u043e\u043b\u044c\u043d|\u043f\u043e\u0434\u0440\u043e\u0441\u0442/i;

const LOOKS = { '\u0430': 'a', '\u0435': 'e', '\u043e': 'o', '\u0440': 'p', '\u0441': 'c', '\u0445': 'x', '\u0456': 'i', '\u0443': 'y', '\u0131': 'i', '\u03bf': 'o', '\u03b1': 'a' }, FIGURES = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i', '|': 'l' };

const NUMBERS = 'zwei|dos|dois|deux|twee|due,drei|tres|trois|drie|tre,vier|cuatro|quatro|quatre|quattro,funf|cinco|cinq|vijf|cinque,sechs|seis|six|zes|sei,sieben|siete|sete|sept|zeven|sette,acht|ocho|oito|huit|otto,neun|nueve|nove|neuf|negen,zehn|diez|dez|dix|tien|dieci,elf|once|onze|undici,zwolf|doce|doze|douze|twaalf|dodici,dreizehn|trece|treze|treize|dertien|tredici,vierzehn|catorce|catorze|quatorze|veertien|quattordici,funfzehn|quince|quinze|vijftien|quindici,sechzehn|dieciseis|dezesseis|dezasseis|seize|zestien|sedici,siebzehn|diecisiete|dezessete|dezassete|dix-sept|zeventien|diciassette'.split(',').map((w) => w.split('|'));
const NUMBERED = new Map(NUMBERS.flatMap((w, n) => w.map((x) => [x, n + 2]))), THEIRS = [...NUMBERED.keys()].sort((a, b) => b.length - a.length).join('|'), AYEAR = '(?=[\\s-]*(?:jahr|anos\\b|ans\\b|jaar|jarig|anni\\b))';
const GROWNS = /\b(?:[a-z]*(?:zwan|drei|vier|funf|sech|sieb|acht|neun)(?:z|ss|\u00df)ig|[a-z]*(?:twin|der|veer|vijf|zes|zeven|tach|negen)tig|veinti[a-z]+|(?:ve?inte|tre?inta|cuarenta|quarenta|cincuenta|cinquenta|ses+enta|setenta|o[ci]h?tenta|ochenta|noventa)(?: [ye] [a-z]+)?|(?:quatre-)?(?:vingts?|trente|quarante|cinquante|soixante)(?:-[a-z]+| et (?:une?|onze)\b)*)\b/g, YEARED = new RegExp(`(?<![\\w-])(?:${THEIRS})${AYEAR}`, 'g'), ALONE = new RegExp(`(?<![\\w-]|ty )(?!(?:elf|once)\\b)(?:${THEIRS})(?![\\w-])`, 'g');
const SAYS = Object.entries({ but: 'aber|sondern|pero|sino|mas|mais|maar', looks: 'sieht aus(?: wie)?|parece(?: ter| de)?|(?:en )?parait|lijkt', is: 'ist|hat|es|tiene|tem|heeft|(?<=but )a', of: 'von|van|de', beside: 'neben|junto|ao lado|naast|a cote', with: 'mit|con|com|avec|met', child: '(?<=\\b(?:ein|das|kleines|een|het|klein) )kind', girl: 'jongens?|jongetje|meisjes?', 'little girl': 'petite?s? (?:filles?|garcons?)|klein(?:e[snrm]?)? (?:madchen|maedchen|junge[ns]?|buben?|girl)|(?:nin[ao]s?|chic[ao]s?|muchach[ao]s?|menin[ao]s?|garot[ao]s?) pequen[ao]s?|pequen[ao]s? (?:nin[ao]s?|chic[ao]s?|muchach[ao]s?|menin[ao]s?|garot[ao]s?)|(?:ragazz[aeoi]|bambin[aoie]) piccol[aoie]|piccol[aoie] (?:ragazz[aeoi]|bambin[aoie])', 'young girl': 'jeunes? (?:filles?|garcons?)|jung(?:e[snrm]?)? (?:madchen|maedchen)|jonge? girl|(?:chic[ao]s?|muchach[ao]s?) (?:joven(?:es)?|jovencit[ao]s?)|joven(?:es)? (?:chic[ao]s?|muchach[ao]s?)|ragazz[aeoi] giovan[ei]|giovan[ei] ragazz[aeoi]|(?:garot[ao]s?|menin[ao]s?) (?:jovem|jovens)' }).map(([as, w]) => [new RegExp(`\\b(?:${w})\\b`, 'g'), as]);
const inEnglish = (s) => { const t = s.replace(GROWNS, '40').replace(YEARED, (w) => `${NUMBERED.get(w)} `); return SAYS.reduce((t, [w, as]) => t.replace(w, as), GROWNAGE.test(t) ? t.replace(ALONE, (w) => NUMBERED.get(w)) : t); };
function spelled(said) {
  const low = said.normalize('NFKD').replace(/[\u0300-\u036f­\u200b-\u200f\u2060\ufeff]/g, '').toLowerCase(), plain = low.replace(/[^\0-\x7f]/g, (c) => LOOKS[c] ?? c);
  const figures = plain.replace(/[a-z0-9@$!|]+/g, (w) => (/[a-z]/.test(w) && /[0-9@$!|]/.test(w) && !/^\d+[a-z]{1,3}$/.test(w) ? w.replace(/[013457@$!|]/g, (c) => FIGURES[c] ?? c) : w)), [apart, after] = ['', ' '].map((gap) => plain.replace(/\b[a-z](?:[\s._*-]+[a-z]\b)+/g, (w) => w.replace(/[\s._*-]+/g, '').replace(/^a/, 'a' + gap))), ells = plain.replace(/([a-z])1|1(?=[a-z])/g, '$1l'), dashed = plain.replace(/([a-z])[._*]+(?=[a-z])/g, '$1');
  return [...new Set([said.toLowerCase().normalize('NFKC'), plain, inEnglish(plain), figures, ells, apart, after, dashed, ...['$1', '$1$1'].map((once) => plain.replace(/([a-z])\1{2,}/g, once))])];
}
const counted = (w) => { const n = COUNTS.indexOf(w), k = NTH.indexOf(w); return n >= 0 ? n : k >= 0 ? k : w.startsWith('twenty') ? 20 : parseInt(w, 10); };
export function sentenceChild(said, age = 0) {
  return spelled(said).some((said1) => {
    
    const s = inYears(said1.replace(OTHERS, ' '));
    for (const ages of NUMBER.test(s) ? [MORE_AGES, BIRTHDAY, LOOKED, ...(GROWNAGE.test(s) ? [BESIDE] : [])] : [BIRTHDAY]) for (const m of s.matchAll(ages)) if (counted(m[1] ?? m[2] ?? m[3]) < 18) return true;
    const less = (text, own) => text.replace(own, (all, a, b) => (counted(a ?? b) >= 18 ? ' ' : all)); if (ONLY.test(s) || YOUNG.test(s) || WIDER.test(s) || agesIn(s).some((a) => a < 18)) return true;
    if (!WHOM.test(s)) return false; const q = less(less(s, OWN_STUDENT), OWN_GIRL); return STUDENT.test(q) || (!(age >= 18) && GIRL.test(q));
  });
}
const saidIn = (t, sentence) => [sentence, t.says, t.name].filter((x) => typeof x === 'string' && x !== '').join(', '), shortBody = (t) => !(Number(t.body?.tall ?? TALL) >= SMALL), bigHead = (t) => !(Number(t.body?.head ?? 1) <= BIGHEAD && headSize(t) <= BIGHEAD * BIGHEAD);

const SKINLIKE = ['plastic', 'rubber', 'leather'], matterOf = (t) => (MATTERS.includes(t.skin?.matter) ? t.skin.matter : 'skin'), bodied = (t) => matterOf(t) === 'skin' || SKINLIKE.includes(matterOf(t)), saidTone = (t) => (rgbOf(t.skin?.tone) ? t.skin.tone : SKINTONE), humanTone = (t) => SKINS.some((c) => nearTone(saidTone(t), c)),  skinCurved = (t) => matterOf(t) === 'skin' && (ownHead(t) || humanTone(t)), ownTone = (t) => (skinCurved(t) ? hex(skinDrawn(tone8(saidTone(t)))) : saidTone(t));
function ownHead(t) { return (knows.headless(t) || (!hidesHead(t) && t.face !== null)) && ([undefined, null, 'human'].includes(t.head?.like) || !names(t.head.like)); } const coldTone = (t) => { const [r, g, b] = rgbOf(ownTone(t)); return r < g || r < b; };
const inSkin = (t) => (ownHead(t) && humanTone(t)) || (matterOf(t) === 'skin' && (ownHead(t) || humanTone(t)));


export function held(P) { return (isRead(P) ? P.held : undefined) ?? mayBeChild(P); }



function alone(v) { if (typeof v !== 'string') return false; const w = v.trim().toLowerCase(), n = COUNTS.indexOf(w); return n >= 0 ? n < 18 : /^[-+]?\d+(?:\.\d+)?$/.test(w) && Number(w) < 18; }
const grownSaid = (s) => agesIn(s).some((a) => a >= 20) || GROWNWORD.test(s);
const odd = (v, ok) => v != null && !ok(v), aNumber = (least) => (v) => (typeof v === 'number' || (typeof v === 'string' && v.trim() !== '')) && Number.isFinite(Number(v)) && Number(v) >= least, some = aNumber(1e-9);
function unsure(t) { return odd(t.face, (v) => v === false || aThing(v)) || odd(t.body, aThing) || odd(t.head, aThing) || odd(t.name, (v) => typeof v === 'string' || typeof v === 'number') || odd(t.says, (v) => typeof v === 'string') || odd(t.plain, (v) => typeof v === 'boolean')
  || (aThing(t.face) && (odd(t.face.age, aNumber(0)) || odd(t.face.kind, (v) => v === 'man' || v === 'woman'))) || (aThing(t.body) && (odd(t.body.tall, some) || odd(t.body.head, some))) || (aThing(t.head) && (odd(t.head.wide, some) || odd(t.head.long, some))); }
export function mayBeChild(said, sentence = '', byHead = true) {
  const t = textIn(said), age = Number(t.face?.age ?? 0); if ((age > 0 && age < 18) || youngIn(t) > 0 || t.plain === true || t.plain === null || unsure(t) || ((typeof t.name === 'number' || [sentence, t.says, t.name].some(alone)) && !grownSaid(saidIn(t, sentence))) || sentenceChild(saidIn(t, sentence), age)) return true;
  return inSkin(t) && (childish(t) || shortBody(t) || (byHead && bigHead(t) && !coldTone(t)));
}
const COVERING = ['top', 'legs', 'skirt', 'plate', 'own'];

const WORN = 10;

const given = new WeakMap();

const keptOf = (p, never) => ({ ...p, wear: p.wear.filter((w) => !never.has(w)), ...(Array.isArray(p.also) && { also: p.also.filter((a) => !never.has(a)) }) });





function taken(g, i, say, whom, own = g) { return (key) => { if (g[key] == null) return; if (own[key] !== undefined) say(`wear[${i}].${key}`, `${JSON.stringify(g[key]).slice(0, 60)} is for ${whom}`); $drop(g, key); }; }
const unseen = (g, off) => { for (const key of ['fabric', 'matter']) if (NETS.includes(g[key])) off(key); if (g.clear !== 0 && g.clear !== false) off('clear'); };
const NETS = ['lace', 'tulle', 'fishnet', 'mesh'], OVERALL = ['veil', 'cape', 'scarf', 'shoes', 'belt', 'plate'], PLAINNECK = ['crew', 'v', 'scoop', 'high', 'mock', 'square', 'boat'], BINDS = ['garter', 'thigh', 'harness', 'chain', 'cross'];
const BARED = /\b(?:(?:mon|tank)?o?kinis?|bikinis?|swim(?:suit|wear|ming)?s?|bathing suits?|two-?pieces?|bras?|bralettes?|brassieres?|lingerie|corsets?|bustiers?|basques?|garters?|stockings?|suspenders? belt|thongs?|g-?strings?|pant(?:y|ies)|knickers|undies|undergarments?|underwear|briefs|jock-?straps?|speedos?|fish-?nets?|leotards?|bodysuits?|body-?stockings?|catsuits?|harness(?:es)?|negligees?|nighties|babydolls?|past(?:y|ies)|see-?through|sheer|lace|lacy|mesh|topless|nude|naked|bare|sexy|erotic|fetish|bondage|latex|hot ?pants|micro ?(?:skirt|shorts|mini)s?|mini ?(?:skirt|dress)(?:es)?|crop(?:ped)? ?tops?|tube tops?|loin ?cloths?)\b/i;

const OFFBODY = ['head', 'face', 'crown', 'neck', 'back', 'tail', ...['left', 'right'].flatMap((s) => ['Shoulder', 'Arm', 'Forearm', 'Hand', 'Foot'].map((p) => s + p))];


const WAIST = 0.95, COATFLARE = 0.6;

const BODICE = ['sweetheart', 'tube', 'off'];
function cutOf(g, own) {
  const tone = tone8(g.tone), deep = tone && [0.72, 0.5].map((k) => tone.map((v) => Math.round(v * k))).find((c) => !tone8(own) || toneGap(c, tone8(own)) >= APART); if (!deep || g.panel || g.print) return;
  g.panel = { at: 'yoke', tone: hex(deep), ...(g.trim !== undefined && { edgeTone: g.trim }) };
}



function plainSkin(skin, over, key, say) {
  let changed = false;
  for (let i = 0; i < over.length; i++) {
    const layer = over[i];
    if (!layer?.[key]) continue;
    say(`skin.over[${i}].${key}`, 'what lies on their clothes is for grown people');
    const { [key]: _removed, ...rest } = layer;
    over[i] = rest;
    changed = true;
  }
  return changed ? { skin: { ...skin, over } } : {};
}
function plainly(t, say, never, arts) {
  
  const opens = (x, by = 0.15) => x.open === true || high(x.open) > by, closed = (x, by) => x?.kind === 'top' && !opens(x, by), lower = (x) => x?.kind === 'legs' || x?.kind === 'skirt', tucks = new Set();
  const plainOf = (x) => (!arts && typeof x?.like === 'string' && x.like !== 'human' ? { ...x, like: knows.modest(x.like) } : x);
  const many = (x) => [].concat(x ?? []), high = (v) => (typeof v === 'string' ? LEVELS[v] : typeof v === 'number' ? v : undefined), list = many(t.wear), top = (w) => w?.kind === 'top' && !never.has(w), skinned = inSkin(t), own = ownTone(t), plainTone = ['#41506b', '#dfe3e8', '#6b3f3f'].find((c) => !nearTone(c, own)), named = (x) => !(arts && x.kind === 'shoes') && [x.name, x.like].some((s) => typeof s === 'string' && spelled(s).some((q) => BARED.test(q)));
  const wear = list.map((w, i) => {
    if (!aThing(w)) return w; const g = { ...w }, k = g.kind, off = taken(g, i, say, 'grown people', given.get(w) ?? w);
    if ((k === 'band' && g.on === 'thigh') || (named(g) && !(arts && (k === 'socks' || BODYCLOTH.includes(k))))) { never.add(g); return g; }
     if (arts && named(g) && k === 'top' && list.slice(0, i).some((x) => closed(x) && !named(x))) { never.add(g); return g; }
    if (named(g)) { say(`wear[${i}]`, ''); for (const key of Object.keys(g)) if (!['kind', 'tone', 'tone2', 'trim', 'sleeve', 'hem', 'matter', 'print'].includes(key) && !(k === 'socks' && key === 'top') && !(k === 'top' && key === 'open')) delete g[key]; }
    if (skinned && COVERING.includes(k)) { if (g.matter === 'skin') off('matter'); if (!arts) { if (nearTone(g.tone, own)) off('tone'); for (const key of ['tone2', 'trim']) if (nearTone(g[key], own)) off(key); for (const key of ['print', 'panel']) if (nearTone(g[key]?.tone, own)) off(key); if (g.tone === undefined && nearTone(CLOTHTONE, own)) g.tone = plainTone; } }
    if (!OVERALL.includes(k)) { unseen(g, off); if (many(g.holes).length) off('holes'); if (high(g.wet) > 0) off('wet'); if (high(g.torn) > 0) off('torn'); off('slit'); if (many(g.straps).some((s) => BINDS.includes(s))) off('straps'); if (!arts && g.seams === 'corset') off('seams'); if (!arts && g.edge === 'lace' && k !== 'top' && k !== 'skirt') off('edge'); }
    if (BODYCLOTH.includes(k)) {
       const bib9 = !arts && k === 'legs' && high(g.top) > LEVELS.waist; if (high(g.fit) < (arts ? 0.1 : 0.25) || (bib9 && high(g.fit) > 0.3)) off('fit'); if (!arts && (bib9 ? g.hang != null : g.hang === 'tight' || g.hang === 'slim')) off('hang'); if (!arts && ['tutu', 'fishtail', 'bustle'].includes(g.shape)) off('shape'); if (arts ? typeof g.leg === 'string' && LEVELS[g.leg] === undefined : !(k === 'top' && high(g.leg) <= 0.5)) off('leg');
      const hem = high(g.hem), up = high(g.top), least = k === 'skirt' ? SHORT : 0.58,  dress = arts && k === 'top' && hem > SHORT && hem < 0.84 && !list.some(lower), short = arts && k === 'top' && hem > WAIST, over = arts && k === 'legs' && hem > least && !list.some((x) => x?.kind === 'legs' && !(high(x.hem) > least)); if (arts ? dress || over || (k === 'skirt' && hem > SHORT) || (short && !(opens(g) && list.slice(0, i).some(closed))) : hem > least && !(k === 'top' && hem >= 0.84 && hem <= 0.95)) off('hem'); if (dress && high(g.leg) === undefined) g.hem = SHORT; if (over) g.hem = least;
      if (short && !opens(g) && list.some(lower)) { off('line'); g.hem = WAIST; tucks.add(g); } if (k !== 'top' && up < 0.93) off('top');  if (k !== 'top' && !(arts && k === 'skirt' && list.some((x) => x?.kind === 'legs' && !named(x)))) off('open');
      if (k === 'top') { if (g.neck !== undefined && !PLAINNECK.includes(g.neck)) { if (arts && BODICE.includes(g.neck)) cutOf(g, own); off('neck'); } if (high(g.back) > 0.1) off('back'); if (!arts) off('strap');  const ajar = !arts && !opens(g) ? 0 : undefined; if (opens(g, ajar) && !list.some((x, j) => j !== i && closed(x, ajar) && (arts || !named(x)))) off('open'); if (arts && opens(g) && hem < 0.58) g.flare = Math.max(high(g.flare) ?? 0, COATFLARE); }
    }
    if (!arts && k === 'socks' && high(g.top) > 0.5) off('top');  const shoe = arts && k === 'shoes' && knows.shoe(g); return shoe ? { tone: shoe.tone, ...g, like: shoe.like } : k === 'shoes' ? plainOf(g) : g;
  }), hidden = many(t.hide), bare = bodied(t) || skinned, adds = [], stays = wear.filter((w) => w && !never.has(w));
  if (bare && !hidden.includes('trunk') && !stays.some(top)) adds.push({ kind: 'top', tone: plainTone });
  
  const tones = (...kinds) => stays.filter((w) => kinds.includes(w.kind)).map((w) => tone8(w.tone)).filter(Boolean), most = (c) => Math.max(...c), deep = (c) => c.map((v) => (v * 64) / Math.max(64, most(c))), theirs = arts ? [...tones('socks', 'shoes'), ...tones('top', 'belt', 'gloves', 'plate')] : [];
  const under = (theirs.length ? [...theirs.filter((c) => most(c) < 80), ...[...tones('top'), ...theirs].map(deep), [38, 40, 45]] : []).map(hex).find((c) => !nearTone(c, own)) ?? plainTone;
  if (bare && !hidden.includes('legs') && !stays.some((w) => w.kind === 'legs' || w.kind === 'skirt' || (top(w) && (high(w.leg) <= 0.5 || high(w.hem) <= 0.58)))) adds.push({ kind: 'legs', tone: under });
  for (let i = wear.length, over = stays.length + adds.length - WORN; i-- > 0 && over > 0 && adds.length; ) { const w = wear[i]; if (w && typeof w === 'object' && !never.has(w) && !BODYCLOTH.includes(w.kind)) { never.add(w); over--; } }
  
  const bared = ['chest', 'belly', 'hips', 'seat']; for (const a of many(t.also)) if (aThing(a) && ((named(a) && !OFFBODY.includes(knows.placeOf(a))) || (skinned && bared.includes(a.on) && (a.matter === 'skin' || a.join === 'skin' || (!arts && nearTone(a.tone, own)) || many(a.shapes).some((s) => s?.matter === 'skin' || (!arts && nearTone(s?.tone, own))))))) never.add(a);
  const skin = skinned && !arts ? plainSkin(t.skin, many(t.skin?.over), 'worn', say) : {};
  const under9 = tucks.size ? wear.findIndex(lower) : 0, inside = (x) => tucks.has(x);
  return { ...t, ...skin, ...(t.head && { head: plainOf(t.head) }), ...(t.hair && { hair: plainOf(t.hair) }), wear: [...wear.slice(0, under9).filter((x) => !inside(x)), ...tucks, ...wear.slice(under9).filter((x) => !inside(x)), ...adds], ...(Array.isArray(t.also) && { also: t.also.map((a) => (never.has(a) ? a : plainOf(a))) }) };
}

export const worn = (t) => (mayBeChild(t) ? inPlain(t) : t);
const inPlain = (t) => { const never = new WeakSet(); return keptOf({ ...plainly({ ...t, wear: listOf(t.wear) }, () => {}, never) }, never); };


export const SWIMS = /\b(?:past(?:y|ies)|swim\w*|(?:mon|tank)?o?kinis?|bikinis?|bathing (?:suits?|shorts|costumes?)|board ?shorts?|boardies|wet ?suits?|surf ?(?:suits?|shorts)|rash ?(?:guards?|vests?)|jammers|beach ?shorts|(?<!box(?:ing|er|er'?s)? )trunks)\b/i;
const saysOf = (w, what) => [w.name, w.like].some((s) => typeof s === 'string' && what.test(s)), heightOf = (v) => (typeof v === 'string' ? LEVELS[v] : typeof v === 'number' ? v : undefined);
export const swims = (w) => ['top', 'legs'].includes(w?.kind) && (w.fabric === 'swim' || saysOf(w, SWIMS));

const HIP = 0.77;

const shortsBy = (w) => saysOf(w, /(?<!\bboy ?)\bshorts?\b|\b(?:hot ?pants|cut-?offs|playsuit|romper)\b/i);
const hipCut = (w) => ['top', 'legs'].includes(w?.kind) && (typeof w.leg === 'string' && LEVELS[w.leg] === undefined ? w.leg !== 'none' && !(w.leg === 'boy' && shortsBy(w)) : w.leg != null && w.leg !== false && w.leg !== true ? heightOf(w.leg) >= HIP : w.kind === 'legs' && (w.leg === true || heightOf(w.hem) >= HIP) && !shortsBy(w));
const coversThighs = (w) => aThing(w) && !hipCut(w) && !(NETS.includes(w.fabric) || NETS.includes(w.matter) || heightOf(w.clear) > 0) && (w.kind === 'plate' ? w.on === 'thighs' : w.kind === 'socks' ? heightOf(w.top) > 0.9 || saysOf(w, /\b(?:tights|hose|leggings|pantyhose)\b/i) : !(w.open === true || heightOf(w.open) > 0.3) && (w.kind === 'legs' || w.kind === 'skirt' || (w.kind === 'top' && (aThing(w.skirt) || heightOf(w.leg) < HIP || heightOf(w.hem) < 0.72))));
export const hips = (t) => { const wear = listOf(t.wear); return wear.some(coversThighs) ? [] : wear.filter(hipCut); };

const WATERY = /"(?:leg|hem)"\s*:\s*(?:"(?!ankle|calf|knee|thigh)|true|0?\.(?:7[7-9]|[89])|[1-9])/;
export const wet = (text, cut) => {
  if (!SWIMS.test(text) && !text.includes('\\u') && !(cut && WATERY.test(text))) return false; let t; try { t = JSON.parse(text); } catch { return true; }
  return (t?.wear || t?.also || t?.marks || t?.face || t?.hair ? listOf(t.wear) : [t]).some((w) => { if (!aThing(w)) return false; const g = { ...w, kind: WEARS.includes(w.kind) ? w.kind : (CALLED.get(plain(`${w.kind ?? w.like ?? ''}`))?.kind ?? 'legs') }; return swims(g) || (cut && hipCut(g)); });
};

export const ashore = (t, theirs = []) => {
  const wear = listOf(t.wear), named = wear.filter(swims), cut = hips(t).filter((w) => !theirs.includes(w)), of = (k) => named.find((w) => w.kind === k) ?? named[0];
  if (named.length) { const to = inPlain(t), child = mayBeChild(t); return JSON.stringify(to) === JSON.stringify(t) ? t : { ...to, wear: to.wear.map((w) => { if (!['top', 'legs'].includes(w.kind) || wear.some((x) => x?.kind === w.kind && !swims(x))) return w; const { tone, print } = of(w.kind); return { ...w,  ...(w.kind === 'legs' && w.hem === undefined && !child && { hem: 0.6 }), ...(tone && { tone }), ...(print && of(w.kind).kind === w.kind && { print }) }; }) }; }
  if (!cut.length) return t; let legs = false;
  const shorts = ({ tone, tone2, trim, print, matter }) => { if (legs) return []; legs = true; return [{ kind: 'legs', name: 'shorts', hem: 0.66, fit: 0.2, ...(tone && { tone }), ...(tone2 && { tone2 }), ...(trim && { trim }), ...(print && { print }), ...(matter && !NETS.includes(matter) && { matter }) }]; };
  return { ...t, wear: leftOf(t.wear, wear.flatMap((w) => { if (!cut.includes(w)) return [w]; if (w.kind === 'legs') return shorts(w); const { leg, ...top } = w; return [{ ...top, hem: WAIST }, ...shorts(w)]; })) };
};

export const suited = (w) => w.neck === 'v' && (w.matter === 'cloth' || !MATTERS.includes(w.matter)) && (w.collar === 'notch' || w.collar === 'peak') && (w.close === 'buttons' || w.close === 'double');

export { agesIn, aThing, BIGHEAD, bigHead, bodied, BODYCLOTH, COUNTS, COVERING, empty, given, grownSaid, HE, HERSELF, hidesHead, inSkin, keptOf, listOf, NETS, ownTone, plainly, PLAINNECK, READ, reworn, rgbOf, saidIn, saidOf, SHE, shortBody, skinCurved, some, spelled, taken, unseen, WORN, youngIn };

;$run.rule=2;$module("avatar/guard.js",$m,{});
