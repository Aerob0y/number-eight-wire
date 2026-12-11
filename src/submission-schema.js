import { CATEGORY_NAMES } from './question-schema.js';
export const SUBMISSION_COUNTRIES={nz:'New Zealand',au:'Australia',jp:'Japan',uk:'United Kingdom'};
export const SUBMISSION_DIFFICULTIES={easy:'Easy',challenge:'Challenge'};
export function validateSubmission(value){
  const errors=[];
  if(!value||typeof value!=='object'||Array.isArray(value))return {ok:false,errors:['Enter a question and its answers.']};
  const clean=(key,max)=>{const s=typeof value[key]==='string'?value[key].trim():'';if(!s||s.length>max)errors.push(`${key}: enter between 1 and ${max} characters.`);return s;};
  const prompt=clean('prompt',180),scope=clean('scope',400),source=clean('source',500);
  const country=value.country,category=value.category,difficulty=value.difficulty??'easy';
  if(!Object.hasOwn(SUBMISSION_DIFFICULTIES,difficulty))errors.push('Choose Easy or Challenge.');
  if(!Object.hasOwn(SUBMISSION_COUNTRIES,country??''))errors.push('Choose a supported country.');
  if(!CATEGORY_NAMES.includes(category))errors.push('Choose a category.');
  try{const u=new URL(source);if(!['https:','http:'].includes(u.protocol)||u.username||u.password)throw Error();if(u.pathname.replace(/\/+$/,'')===''&&!u.search)errors.push('Link to the specific page that confirms the answers, not just a homepage.');}catch{errors.push('Add a valid http or https reference URL.');}
  const answers=Array.isArray(value.answers)?value.answers.map(a=>typeof a==='string'?a.trim():''):[];
  if(answers.length<2||answers.length>30||answers.some(a=>!a||a.length>120))errors.push('Add 2–30 answers, each no longer than 120 characters.');
  const keys=answers.map(a=>a.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,''));
  if(new Set(keys).size!==keys.length)errors.push('Each answer must be distinct; remove spelling duplicates.');
  return errors.length?{ok:false,errors}:{ok:true,value:{country,category,difficulty,prompt,scope,source,answers}};
}

/** GitHub issue form used by the static site, where the submission endpoint can't run. */
export const SUGGESTION_ISSUE_NEW='https://github.com/Aerob0y/number-eight-wire/issues/new';
export const SUGGESTION_TEMPLATE='question-suggestion.yml';
/** Blank issue form, for plain links on the site. */
export const SUGGESTION_FORM_URL=`${SUGGESTION_ISSUE_NEW}?template=${SUGGESTION_TEMPLATE}`;
/** Prefilled link to the issue form. Field names match the ids in .github/ISSUE_TEMPLATE/question-suggestion.yml. */
export function suggestionIssueUrl(value){
  const url=new URL(SUGGESTION_ISSUE_NEW);
  const prompt=String(value.prompt??'').trim();
  url.searchParams.set('template',SUGGESTION_TEMPLATE);
  url.searchParams.set('title',`Question suggestion: ${prompt.length>80?`${prompt.slice(0,79)}…`:prompt}`);
  if(Object.hasOwn(SUBMISSION_COUNTRIES,value.country??''))url.searchParams.set('country',SUBMISSION_COUNTRIES[value.country]);
  if(CATEGORY_NAMES.includes(value.category))url.searchParams.set('category',value.category);
  const difficulty=value.difficulty??'easy';
  if(Object.hasOwn(SUBMISSION_DIFFICULTIES,difficulty))url.searchParams.set('difficulty',SUBMISSION_DIFFICULTIES[difficulty]);
  url.searchParams.set('prompt',prompt);
  url.searchParams.set('scope',String(value.scope??'').trim());
  url.searchParams.set('answers',(Array.isArray(value.answers)?value.answers:[]).join('\n'));
  url.searchParams.set('source',String(value.source??'').trim());
  return url.href;
}
