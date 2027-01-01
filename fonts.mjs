import {create} from 'fontkit'
import {getScript} from 'unicode-properties'
const standard=new Set(['Common','Inherited','Latin','Unknown'])
// Fontkit represents some OpenType arrays as lazy arrays, others as plain arrays.
const at=(a,i)=>a?.get ? a.get(i) : a?.[i]
function substitutions(font,chars){
 const map=new Map(),seen=new Set(),classes=new Uint8Array(font.numGlyphs)
 try{
  const def=font.GDEF?.glyphClassDef
  if(def?.classValueArray)classes.set(def.classValueArray,def.startGlyph)
  for(const r of def?.classRangeRecord||[])classes.fill(r.class,r.start,r.end+1)
 }catch{ /* A broken optional table should not discard usable outlines. */ }
 function add(id,inputs,tag,ligature=false){
  if(!id||id>=font.numGlyphs)return
  let item=map.get(id)
  if(!item)map.set(id,item={tags:new Set(),inputs,ligature})
  if(ligature&&!item.ligature){item.inputs=inputs;item.ligature=true}
  item.tags.add(tag)
 }
 function visit(g,index,tag){
  const key=tag+':'+index
  if(seen.has(key))return
  seen.add(key)
  const lookup=at(g.lookupList,index)
  for(const raw of lookup?.subTables||[]){
   try{
    const t=raw.extension||raw
    const follow=rule=>{for(const r of rule?.lookupRecords||[])visit(g,r.lookupListIndex,tag)}
    follow(t)
    for(const set of t.ruleSets||t.chainRuleSets||t.classSet||t.chainClassSet||[])
     for(const rule of set||[])follow(rule)
    function read(id,i){
     if(t.ligatureSets){
      for(const l of at(t.ligatureSets,i)||[])add(l.glyph,[id,...l.components],tag,true)
     }else if(t.deltaGlyphID!=null)add((id+t.deltaGlyphID)&65535,[id],tag)
     else if(t.substitute)add(at(t.substitute,i),[id],tag)
     else if(t.alternateSet||t.sequences)
      for(const out of at(t.alternateSet||t.sequences,i)||[])add(out,[id],tag)
    }
    t.coverage?.glyphs?.forEach(read)
    for(const r of t.coverage?.rangeRecords||[])
     for(let id=r.start;id<=r.end&&id<font.numGlyphs;id++)read(id,r.startCoverageIndex+id-r.start)
   }catch{ /* Keep results from other subtables. */ }
  }
 }
 try{
  const g=font.GSUB
  for(const {tag,feature} of g?.featureList||[])
   for(const idx of feature.lookupListIndexes)try{visit(g,idx,tag)}catch{}
 }catch{ /* Glyph names and Unicode remain available without GSUB. */ }
 function source(id,depth=0){
  if(depth>8)return ''
  const c=chars.get(id)
  if(c&&!/\p{Co}/u.test(c))return c
  const item=map.get(id)
  if(!item||item.inputs.length>32)return ''
  let text=''
  for(const part of item.inputs){
   const value=source(part,depth+1)
   if(!value||text.length+value.length>64)return ''
   text+=value
  }
  return text
 }
 return id=>{
  const item=map.get(id),tags=[...item?.tags||[]]
  const text=item?.inputs.map(i=>source(i))||[]
  const base=text.every(Boolean)?text.join(''):''
  const ligature=!!item?.ligature||classes[id]===2
  return [item?.ligature?base:'',tags,{base,ligature,gdef:classes[id]}]
 }
}
export function parse(bytes){
 const font=create(new Uint8Array(bytes))
 if(!font.numGlyphs||!font.unitsPerEm)throw Error('Unsupported font')
 const chars=new Map(),rows=[]
 for(const cp of font.characterSet){
  const id=font.glyphForCodePoint(cp).id
  // Prefer the Greek letter over its compatibility alias when both share one outline.
  const existing=chars.get(id)
  if(!existing||/[\p{Co}\p{Cc}]/u.test(existing)||(existing==='µ'&&cp===0x3bc))chars.set(id,String.fromCodePoint(cp))
 }
 const info=substitutions(font,chars)
 for(let id=1;id<font.numGlyphs;id++){
  const char=chars.get(id)||'', [lig,tags,meta]=info(id)
  const value=char&&!/\p{Co}/u.test(char)?char:meta.base
  const script=value?getScript(value.codePointAt(0)):''
  const extra=[lig,tags,standard.has(script)?'':script,meta]
  try{
  const g=font.getGlyph(id),b=g.bbox
  const bounds=[b.minX,b.minY,b.maxX,b.maxY]
  rows.push([g.name||'gid'+id,char,g.advanceWidth,g.path.toSVG(),bounds.every(Number.isFinite)?bounds:null,...extra])
  }catch{rows.push(['gid'+id,char,0,'',null,...extra])}
 }
 const o=font['OS/2']||{}
 return {rows,name:font.fullName||font.familyName||'Local font',style:font.subfamilyName||'Regular',upm:font.unitsPerEm,metrics:[o.sTypoAscender||font.ascent,o.sCapHeight||font.capHeight,o.sxHeight||font.xHeight,o.sTypoDescender||font.descent]}
}
let kit
export async function merge(rows){
 const pk=await (kit??=PathKitInit({locateFile:()=>new URL('pathkit.wasm',location.href).href}))
 const output=Object.create(null)
 for(const [name,,,d] of rows){
  if(!d){output[name]=[[],[], ''];continue}
  let path
  try{
   path=pk.FromSVGString(d)
   path.simplify()
   const contours=[]
   let c
   for(const [op,...v] of path.toCmds()){
    if(op===0){c=[];contours.push(c)}
    if(op===5)continue
    const kind=op===4?'curve':op===2?'qcurve':'line'
    for(let i=0;i<v.length;i+=2)c.push([v[i],v[i+1],i+2===v.length?kind:null,false])
    if(op>0&&c.length>1&&c.at(-1)[0]===c[0][0]&&c.at(-1)[1]===c[0][1])c[0]=c.pop()
   }
   output[name]=[contours,[],path.toSVGString()]
  }catch{output[name]=null}finally{path?.delete()}
 }
 return output
}
export {classifyGlyph} from './categories.mjs'
