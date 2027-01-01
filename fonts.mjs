import {create} from 'fontkit'
import {getScript} from 'unicode-properties'
const standard=new Set(['Common','Inherited','Latin','Unknown'])
function substitutions(font,chars){
 const map=new Map(),g=font.GSUB
 for(const {tag,feature} of g?.featureList||[]){
  if(!['liga','dlig','rlig','clig','hlig'].includes(tag))continue
  for(const idx of feature.lookupListIndexes){
   for(const raw of g.lookupList.get(idx).subTables){
    const t=raw.extension||raw
    if(!t.ligatureSets)continue
    const ids=t.coverage.glyphs||[]
    if(!ids.length)for(const r of t.coverage.rangeRecords||[])for(let j=r.start;j<=r.end;j++)ids.push(j)
    ids.forEach((id,i)=>{
     for(const l of t.ligatureSets.get(i)||[]){
      const parts=[id,...l.components].map(x=>chars.get(x))
      const row=map.get(l.glyph)||[parts.every(Boolean)?parts.join(''):'',[]]
      row[1].push(tag);map.set(l.glyph,row)
     }
    })
   }
  }
 }
 return map
}
export function parse(bytes){
 const font=create(new Uint8Array(bytes))
 if(!font.numGlyphs||!font.unitsPerEm)throw Error('Unsupported font')
 const chars=new Map(),rows=[]
 for(const cp of font.characterSet){
  const id=font.glyphForCodePoint(cp).id
  if(!chars.has(id))chars.set(id,String.fromCodePoint(cp))
 }
 let lig=new Map()
 try{lig=substitutions(font,chars)}catch{ /* Optional GSUB data may be incomplete. */ }
 for(let id=1;id<font.numGlyphs;id++){
  const char=chars.get(id)||''
  try{
  const g=font.getGlyph(id),b=g.bbox
  const script=char?getScript(char.codePointAt(0)):''
  const bounds=[b.minX,b.minY,b.maxX,b.maxY]
  rows.push([g.name||'gid'+id,char,g.advanceWidth,g.path.toSVG(),bounds.every(Number.isFinite)?bounds:null,...(lig.get(id)||['',[]]),standard.has(script)?'':script])
  }catch{rows.push(['gid'+id,char,0,'',null,'',[],''])}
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
