// Keep inferred character identities out of the actual Unicode and copy fields.
const ligGroups={liga:'Standard ligatures',dlig:'Discretionary ligatures',rlig:'Required ligatures',clig:'Contextual ligatures',hlig:'Historical ligatures'}
const figureGroups={sups:'Superscript',subs:'Subscript',sinf:'Subscript',numr:'Numerators',dnom:'Denominators',ordn:'Ordinals',onum:'Old-style numerals',lnum:'Lining numerals',tnum:'Tabular numerals',pnum:'Proportional numerals'}
const digits='zero one two three four five six seven eight nine'.split(' ')
const accents=/^(?:acute|grave|caron|circumflex|macron|breve|dieresis|hungarumlaut|dotaccent|dotabove|dotbelow|tilde|cedilla|hook|ogonek|ring|commaaccent|dblgrave|horn|dotted|dottedi|slash|stroke|bar|umlaut|doubleacute|doublegrave|accent|dot|below|above|under|comb)+$/i
const letterPairs=/^(?:[A-Z]{2,3}|[A-Za-z](?:_[A-Za-z])+|ff[bfhijklrt]?|f[bhijklrt]|c[hklt]|s[hkltp]|tt|Th|AA|aa|ae|oe|ij|tz|ct|st)$/
function decodeName(name){
 if(/^uni(?:[0-9a-f]{4}){1,16}$/i.test(name))return name.slice(3).match(/..../g).map(h=>String.fromCharCode(parseInt(h,16))).join('')
 if(/^u[0-9a-f]{4,6}$/i.test(name)&&parseInt(name.slice(1),16)<=0x10ffff)return String.fromCodePoint(parseInt(name.slice(1),16))
 return ''
}
function byName(name,base,tags){
 const [stem,...suffix]=name.split(/[.\-]/)
 const flags=suffix.map(s=>s.toLowerCase())
 const has=f=>tags.includes(f)||flags.includes(f)
 for(const [tag,label] of Object.entries(ligGroups))if(flags.includes(tag))return label
 if(/^(?:space|nbspace|nonbreakingspace|uni00a0|(?:thin|figure|hair|en|em|narrow|nonbreaking|zeroWidth|uni200b)space)$/i.test(stem))return 'Spaces'
 if(/^(?:\.null|nonmarkingreturn|control|NULL|CR$|ZWJ$|ZWNJ$)/.test(name))return 'Controls'
 if(has('smcp')||has('c2sc')||has('sc')||has('small')||/small$/i.test(stem))return 'Small caps'
 if(/^(?:onehalf|onequarter|threequarters|onethird|twothirds|oneeighth|threeeighths|fiveeighths|seveneighths|fraction)$/i.test(stem))return 'Prebuilt fractions'
 if(has('sups')||/superior|superscript/i.test(name))return 'Superscript'
 if(has('subs')||has('sinf')||/inferior|subscript/i.test(name))return 'Subscript'
 if(has('numr')||/numerator/i.test(name))return 'Numerators'
 if(has('dnom')||/denominator/i.test(name))return 'Denominators'
 if(has('ordn')||/^ord(?:masculine|feminine)/i.test(stem))return 'Ordinals'
 const figureStyle=Object.keys(figureGroups).find(has)
 if(!base&&figureStyle)return figureGroups[figureStyle]
 if(/^\p{N}$/u.test(base)||digits.some(d=>stem.toLowerCase().startsWith(d))||/^[0-9]$/.test(stem)){
  if(/oldstyle|\.osf|\.tosf/i.test(name))return 'Old-style numerals'
  if(/\.tf\b|tabular/i.test(name))return 'Tabular numerals'
  return figureGroups[figureStyle]||'Numerals'
 }
 if(accents.test(stem)||/comb(?:ining)?$|^undercommaaccent/i.test(stem))return 'Marks'
 if(/arrow/i.test(stem))return 'Arrows'
 if(/^(?:dollar|cent|sterling|yen|euro|currency|minus|plus|equal|multiply|divide|percent|perthousand|summation|integral|radical|infinity|less|greater|mu|approxequal)$/i.test(stem))return 'Currency & math'
 if(/^(?:paren|bracket|brace|period|comma|exclam|question|punct|quote|guil|hyphen|emdash|endash|dash|slash|backslash|colon|semicolon|ampersand|asterisk|at$|bullet|dagger|copyright|registered|trademark|bar$|ellipsis|middot|underscore)/i.test(stem))return 'Punctuation & symbols'
 if(letterPairs.test(stem)||has('lig')||flags.includes('liga')||flags.includes('dlig')||/ligature$/i.test(name))return 'Ligatures'
 const label=stem.match(/^uni[e-f][0-9a-f]{3}$/i)&&suffix.length?suffix[0]:stem
 if(/^[A-Za-z]$/.test(label)||/^[A-Za-z]$/.test(base))return 'Letter alternates'
 if(/^[a-z]/i.test(label)&&accents.test(label.slice(1)))return /^[A-Z]/.test(label)?'Uppercase accents':'Lowercase accents'
 if(tags.some(t=>/^(?:ss\d\d|cv\d\d|salt|swsh|cswh|aalt|calt|locl|titl|hist|init|medi|fina|isol)$/.test(t))||flags.some(t=>/^(?:alt\d*|ss\d\d|swash|salt|locl.*)$/.test(t)))return 'Alternates'
}
export function classifyGlyph([name,c,w,path,b,lig,tags=[],script,meta={}],reference={}){
 const mapped=c&&!/\p{Co}/u.test(c)
 const stem=name.split('.')[0]
 const inferred=decodeName(stem)
 const base=meta.base||inferred
 const char=mapped?c:base
 if(/^[\p{Z}\u200b\ufeff]$/u.test(char))return 'Spaces'
 if(/^[\p{Cc}\p{Cf}]$/u.test(char))return 'Controls'
 for(const [tag,label] of Object.entries(ligGroups))
  if(tags.includes(tag)&&(lig||meta.ligature))return label
 if(/^[\ufb00-\ufb06]$/u.test(c))return 'Ligatures'
 if(!mapped){
  const special=byName(name,base,tags)
  if(special&&special!=='Letter alternates'&&special!=='Alternates'&&special!=='Ligatures')return special
  if(meta.gdef===3)return 'Marks'
  if(meta.gdef===4)return 'Components'
  if(script&&!lig)return script
  if(lig||meta.ligature||special==='Ligatures'||/^\p{L}{2,}$/u.test(inferred))return 'Ligatures'
  if(special)return special
 }
 if(script)return script
 if(char){
  if([...char].length===1)for(const [kind,order] of Object.entries(reference))if(order.includes(char))return kind
  if(/^[\u2190-\u21ff\u27f0-\u27ff\u2900-\u297f\u2b00-\u2b11\u2b30-\u2b4f\u{1f800}-\u{1f8ff}]$/u.test(char))return 'Arrows'
  if(/^[\u2150-\u215f\u2189]$/u.test(char))return 'Prebuilt fractions'
  if(/^[\u2070-\u207f]$/u.test(char))return 'Superscript'
  if(/^[\u2080-\u209f]$/u.test(char))return 'Subscript'
  if(/[\p{Sc}\p{Sm}]/u.test(char))return 'Currency & math'
  if(/[\p{Lu}\p{Lt}]/u.test(char))return 'Uppercase accents'
  if(/\p{Ll}/u.test(char))return 'Lowercase accents'
  if(/\p{N}/u.test(char))return 'Numerals'
  if(/[\p{M}\p{Sk}]/u.test(char))return 'Marks'
  if(/\p{L}/u.test(char))return 'Letters'
  if(/[\p{P}\p{S}]/u.test(char))return 'Punctuation & symbols'
 }
 if(/\p{Co}/u.test(c||inferred))return 'Private use'
 if(c)return 'Unassigned characters'
 if(meta.gdef===1)return 'Letters'
 return 'Unencoded glyphs'
}
