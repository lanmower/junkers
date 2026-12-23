
export const SAVI = '{"is":"savi"}';




export const isText = (s) => "{[=".includes(s?.trimStart()[0]), noOne = (person, shown) => person === "{ }" || person === SAVI || (shown === SAVI && !isText(person));
