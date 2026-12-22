import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'

const browser = await chromium.launch({channel:'chrome'})
const origin = 'http://127.0.0.1:4173'
const mobile = process.argv.includes('--touch')
try {
 for (const width of mobile ? [360,390] : [768,1024,1440]) {
  const page = await browser.newPage({
   viewport:{width,height:860}, deviceScaleFactor:.55,
   hasTouch:mobile, isMobile:mobile, reducedMotion:mobile?'reduce':'no-preference',
   serviceWorkers:'block'
  })
  page.setDefaultTimeout(4000)
  const external = []
  await page.route('**/*',route=>{
   const url = new URL(route.request().url())
   if(url.origin===origin) return route.continue()
   external.push(url)
   return route.abort()
  })
  const press = locator => mobile ? locator.tap() : locator.click()
  await page.goto(origin)
  await page.evaluate(()=>document.fonts.ready)
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && document.images[0].naturalWidth>0))
  await page.screenshot({path:'local'+width+'.png'})
  await page.keyboard.press('Tab')
  assert(await page.evaluate(()=>document.activeElement.matches('.firma:focus-visible')))
  for (const link of await page.locator('a[href^="#"]:not([href="#zona"]):visible').all()){
   const target = await link.getAttribute('href')
   await press(link)
   assert.equal(new URL(page.url()).hash,target)
   assert(await page.locator(target).isVisible())
  }
  await press(page.locator('form button'))
  assert.equal(await page.locator('[aria-invalid=true]').count(),5)
  const plans='Busco una vivienda en la costa.\n¿Plazos & condiciones?'
  for(const [name,value] of Object.entries({nombre:'Prueba',telefono:'123',correo:'mal',descripcion:plans})){
   await page.fill('[name='+name+']',value)
  }
  await page.selectOption('[name=objetivo]','Comprar')
  await page.selectOption('[name=presupuesto]',{index:2})
  await page.selectOption('[name=objetivo]','Vender')
  assert(!await page.isVisible('[name=presupuesto]'))
  assert(!await page.evaluate(()=>decodeURIComponent(chatUrl('')).includes('Presupuesto:')))
  await page.selectOption('[name=objetivo]','Invertir')
  await press(page.locator('form button'))
  assert.equal(await page.locator('[aria-invalid=true]').count(),2)
  await page.fill('[name=telefono]','+1 202 555 0100')
  await page.fill('[name=correo]','test@example.org')
  const data = ()=>page.evaluate(()=>Array.from(new FormData(document.forms[0])).filter(([k])=>k!=='zona'))
  const original = await data()
  await page.locator('.opciones button').first().focus()
  await page.keyboard.press('End')
  assert.equal(await page.innerText('#detalle h3'),'Santo Domingo')
  for(const name of ['Las Terrenas','Samaná','Santo Domingo','Punta Cana']){
   await press(page.getByRole('button',{name,exact:true}))
   assert.equal(await page.innerText('#detalle h3'),name)
   await press(page.locator('#detalle a'))
   assert.equal(await page.inputValue('#zona'),name)
   assert.deepEqual(await data(),original)
  }
  await press(page.locator('.selection a'))
  assert(await page.evaluate(()=>document.activeElement.id==='zona'))
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await page.locator('#consulta').screenshot({path:'form'+width+'.png'})
  assert.equal(external.length,0)
  const intercepted=page.waitForEvent('requestfailed',r=>r.url().startsWith('https://wa.me/'))
  await press(page.locator('form button'))
  await intercepted
  assert.equal(external.length,1)
  const [url]=external
  assert.equal(url.origin+url.pathname,'https://wa.me/18492065831')
  const message=url.searchParams.get('text')
  for(const [,value] of original) assert(message.includes(value))
  assert(message.includes('Zona: Punta Cana'))
  assert(!message.includes('Samaná'))
  console.log(width,'OK, WhatsApp interceptado')
  await page.close()
 }
} finally {
 await browser.close()
}
