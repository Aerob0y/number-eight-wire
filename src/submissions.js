import { CATEGORY_NAMES } from './question-schema.js';
import { SUBMISSION_COUNTRIES,validateSubmission } from './submission-schema.js';
const button=document.createElement('button');button.className='suggest-launch';button.textContent='Suggest a question';button.type='button';
const dialog=document.createElement('dialog');dialog.className='suggest-dialog';dialog.setAttribute('aria-labelledby','suggest-title');
dialog.innerHTML=`<form id="suggest-form"><div class="suggest-top"><p class="eyebrow">A QUESTION FOR THE ROAD</p><button type="button" class="suggest-close" aria-label="Close question suggestion">×</button></div><h2 id="suggest-title">Share a little knowledge.</h2><p>Suggest a question with several right answers. Suggestions go into a review inbox and won’t appear in the game until approved. No personal details needed.</p><div class="suggest-grid"><label>Country<select name="country">${Object.entries(SUBMISSION_COUNTRIES).map(([id,name])=>`<option value="${id}">${name}</option>`).join('')}</select></label><label>Category<select name="category">${CATEGORY_NAMES.map(name=>`<option>${name}</option>`).join('')}</select></label></div><label>Question<input name="prompt" required maxlength="180" placeholder="Name a…"></label><label>What counts as an answer?<textarea name="scope" required maxlength="400" placeholder="Set clear limits, such as a year or a defined group."></textarea></label><label>Accepted answers — one per line<textarea name="answers" required maxlength="3600" placeholder="At least two different answers"></textarea></label><label>Reference link<input name="source" type="url" required maxlength="500" placeholder="https://…"></label><p class="suggest-status" role="status"></p><div class="suggest-actions"><button class="primary" type="submit">Submit for review</button><button type="button" class="quiet suggest-download">Download draft</button></div><p class="suggest-note">Drafts stay in this browser when storage is available. If this preview has no submission server, download your draft instead.</p></form>`;
document.body.append(button,dialog);
const form=dialog.querySelector('form'),status=dialog.querySelector('.suggest-status'),submit=form.querySelector('[type=submit]');
const key='number-eight-wire.question-draft.v1';let busy=false;
const values=()=>({country:form.elements.country.value,category:form.elements.category.value,prompt:form.elements.prompt.value,scope:form.elements.scope.value,answers:form.elements.answers.value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean),source:form.elements.source.value});
function saveDraft(){try{localStorage.setItem(key,JSON.stringify(values()));}catch{}}
button.addEventListener('click',()=>{dialog.showModal();form.elements.prompt.focus();});
dialog.querySelector('.suggest-close').addEventListener('click',()=>dialog.close());
form.addEventListener('input',saveDraft);
try{const draft=JSON.parse(localStorage.getItem(key));if(draft)for(const name of ['country','category','prompt','scope','answers','source'])if(draft[name]!=null)form.elements[name].value=name==='answers'&&Array.isArray(draft[name])?draft[name].join('\n'):String(draft[name]);}catch{}
form.querySelector('.suggest-download').addEventListener('click',()=>{
 const blob=new Blob([JSON.stringify({status:'draft-not-submitted',...values()},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='number-eight-wire-question-draft.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Draft downloaded. It has not been submitted for review.';
});
form.addEventListener('submit',async event=>{
 event.preventDefault();if(busy)return;
 const checked=validateSubmission(values());if(!checked.ok){status.textContent=checked.errors.join(' ');return;}
 busy=true;submit.disabled=true;status.textContent='Saving your suggestion…';saveDraft();
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),10000);
 try{
  const response=await fetch('./api/questions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(checked.value),signal:controller.signal});
  const json=await response.json().catch(()=>null);
  if(!response.ok||!json?.id||json.status!=='pending-review')throw new Error(json?.error||(response.status===404||response.status===405?'This static preview has no submission inbox. Download your draft instead.':'Your suggestion was not confirmed. Your draft is still available.'));
  status.textContent=`Saved for review. Reference ${json.id.slice(0,8)}. Thank you!`;form.reset();try{localStorage.removeItem(key);}catch{}
 }catch(error){status.textContent=error.name==='AbortError'?'No confirmation received. Your draft is saved here; please check before resubmitting.':error.message;}
 finally{clearTimeout(timeout);busy=false;submit.disabled=false;}
});
