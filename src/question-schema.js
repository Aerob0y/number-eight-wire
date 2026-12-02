export const CATEGORY_NAMES = ['Kiwi life','Geography','Music and entertainment','History','Sport','Culture and language','Nature and general knowledge'];
export const makeQuestion = (id,category,prompt,scope,source,rows) => ({
  id,category:CATEGORY_NAMES[category],prompt,scope,source,
  answers:rows.map(([text,band,...aliases],i)=>({id:`${id}-${i}`,text,band,aliases})),
});
