import { CATEGORY_NAMES } from './question-schema.js';
export const SUBMISSION_COUNTRIES={nz:'New Zealand',au:'Australia',jp:'Japan',uk:'United Kingdom'};
export function validateSubmission(value){
  const errors=[];
  if(!value||typeof value!=='object'||Array.isArray(value))return {ok:false,errors:['Enter a question and its answers.']};
  const clean=(key,max)=>{const s=typeof value[key]==='string'?value[key].trim():'';if(!s||s.length>max)errors.push(`${key}: enter between 1 and ${max} characters.`);return s;};
  const prompt=clean('prompt',180),scope=clean('scope',400),source=clean('source',500);
  const country=value.country,category=value.category;
  if(!Object.hasOwn(SUBMISSION_COUNTRIES,country??''))errors.push('Choose a supported country.');
  if(!CATEGORY_NAMES.includes(category))errors.push('Choose a category.');
  try{const u=new URL(source);if(!['https:','http:'].includes(u.protocol)||u.username||u.password)throw Error();}catch{errors.push('Add a valid http or https reference URL.');}
  const answers=Array.isArray(value.answers)?value.answers.map(a=>typeof a==='string'?a.trim():''):[];
  if(answers.length<2||answers.length>30||answers.some(a=>!a||a.length>120))errors.push('Add 2–30 answers, each no longer than 120 characters.');
  const keys=answers.map(a=>a.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,''));
  if(new Set(keys).size!==keys.length)errors.push('Each answer must be distinct; remove spelling duplicates.');
  return errors.length?{ok:false,errors}:{ok:true,value:{country,category,prompt,scope,source,answers}};
}
