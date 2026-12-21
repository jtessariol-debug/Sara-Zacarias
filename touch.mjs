import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'})
try{
for(const width of [360,390,1440]){
 const p=await b.newPage({viewport:{width,height:800},hasTouch:true,isMobile:width<500,reducedMotion:'reduce'})
 await p.goto('http://127.0.0.1:4173/')
 await p.evaluate(()=>document.fonts.ready)
 await p.tap('.alt')
 await p.tap('.opciones button:last-child')
 await p.tap('#detalle a')
 assert.equal(await p.innerText('#elegida'),'Zona elegida: Santo Domingo')
 await p.selectOption('[name=objetivo]','Invertir')
 await p.selectOption('[name=presupuesto]',{index:2})
 await p.fill('textarea','Consulta de inversión')
 await p.tap('.selection a')
 await p.fill('#zona','Samaná')
 await p.selectOption('[name=objetivo]','Vender')
 assert(!await p.isVisible('[name=presupuesto]'))
 await p.selectOption('[name=objetivo]','Invertir')
 assert((await p.inputValue('[name=presupuesto]')).includes('350k'))
 for(const [key,val] of Object.entries({nombre:'Prueba',pais:'Canadá',correo:'incorrecto',telefono:'+1 202 555 0100'}))await p.fill('[name='+key+']',val)
 await p.tap('form button')
 assert(await p.isVisible('#correo-error'))
 await p.fill('[name=correo]','test@example.org')
 assert(!await p.isVisible('#correo-error'))
 await p.tap('form button')
 assert.match(await p.innerText('strong'),/vista previa/)
 const result=await p.evaluate(()=>{
 const url=new URL(chatUrl(''))
 return [url.hostname,url.searchParams.get('text'),document.documentElement.scrollWidth<=innerWidth]
 })
 assert(result[0]==='wa.me'&&result[1].includes('Zona: Samaná')&&!result[1].includes('Santo Domingo')&&result[2])
 console.log(width,'OK')
}
}finally{await b.close()}
