import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {classifyGlyph,parse} from './fonts.mjs'
const group=(name,c='',tags=[],meta={})=>classifyGlyph([name,c,500,'',null,'',tags,'',meta])
test('unencoded ligatures, numeral styles, marks and spaces',()=>{
 for(const n of 'AA a_e AE ch ck cl ct f_f_b f_f_h f_f_i f_f_j f_f_k f_f_l ffr fft ff FF fh fi FI fj fk fl FL fr ft HE MB MD ME oe OE sh sk sl sp st TE Th tt TT UB uni00660068'.split(' '))assert.equal(group(n),'Ligatures',n)
 for(const n of 'zero one two three four five six seven eight nine'.split(' ')){
  assert.equal(group(n+'.alt'),'Numerals')
  assert.equal(group(n+'.osf'),'Old-style numerals')
  assert.equal(group(n+'.tnum'),'Tabular numerals')
  assert.equal(group(n+'.numr'),'Numerators')
  assert.equal(group(n+'.dnom'),'Denominators')
 }
 assert.equal(group('acutecomb'),'Marks')
 assert.equal(group('space',' '),'Spaces')
 assert.equal(group('space'),'Spaces')
 assert.equal(group('uni00A0','\u00a0'),'Spaces')
 assert.equal(group('A.sc'),'Small caps')
 assert.equal(group('A.alt'),'Letter alternates')
 assert.equal(group('f_h.dlig'),'Discretionary ligatures')
})
test('feature and class data cover unnamed or private glyphs without fabricating Unicode',()=>{
 assert.equal(group('gid1','',['tnum'],{base:'8'}),'Tabular numerals')
 assert.equal(group('gid2','\ue000',['smcp'],{base:'a'}),'Small caps')
 assert.equal(group('gid3','',['dlig'],{ligature:true}),'Discretionary ligatures')
 assert.equal(group('gid4','',[],{gdef:3}),'Marks')
 assert.equal(group('gid5','\ue012'),'Private use')
 assert.equal(group('gid6'),'Unencoded glyphs')
})
test('uploaded Golgotha matches the published ligatures',()=>{
 const {rows}=parse(readFileSync(new URL('./Golgotha.otf',import.meta.url)))
 const published=JSON.parse(readFileSync(new URL('./glyphs.json',import.meta.url)))
 assert.equal(rows.length,published.length)
 const categories=items=>items.map(r=>[r[0],classifyGlyph(r)]).sort()
 assert.deepEqual(categories(rows),categories(published))
 const ligatures=items=>items.filter(r=>r[5]).map(r=>[r[0],r[5],classifyGlyph(r)]).sort()
 assert.equal(ligatures(rows).length,22)
 assert.deepEqual(ligatures(rows),ligatures(published))
})
