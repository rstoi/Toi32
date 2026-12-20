const fs=require('fs'),sharp=require('sharp')
const {casos,noteData,plate,withFigure}=Function(['casos','grafico','notas'].map(s=>fs.readFileSync('dist/'+s+'.js','utf8')).join('\n')+'\nreturn {casos,noteData,plate,withFigure}')()
const out=process.argv[2]
async function main(){
 const base=casos.map(a=>noteData(a))
 fs.writeFileSync(out+'/base.json',JSON.stringify(base))
 for(const [i,s] of base.entries()){
  const jpg=async s=>await sharp(Buffer.from(plate(s))).flatten({background:'#fff'}).jpeg({quality:96}).toBuffer()
  fs.writeFileSync(out+'/'+s.a.id+'.jpg',await jpg(s))
  if(process.argv[3]){
   const test=noteData(s.a,[[8],[8],[6,8],[3,4,5,2],[100],[23]][i],true)
   let bytes=await withFigure(fs.readFileSync('dist/notas/'+s.a.id+'.pdf'),await jpg(test)).arrayBuffer()
   fs.writeFileSync(out+'/test-'+s.a.id+'.pdf',Buffer.from(bytes))
  }
 }
}
main()
