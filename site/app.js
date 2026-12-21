const {whatsapp,correo,instagram,linkedin,proyectos,retrato}=window.config
const art=document.querySelector('.art')
if(!retrato)for(let i=-4;i<=4;i++){
 const arc=document.createElement('i')
 arc.style.transform='translateX('+i*2.7+'%) scaleY('+(1.075-Math.abs(i)*.043)+')'
 arc.style.borderColor=i%2?'#1e4d7a77':'#b08d47'
 art.append(arc)
}
if(retrato){
 const photo=art.querySelector('img')
 photo.src=retrato
 photo.alt='Retrato de Sara Zacarías'
}
const footer=document.querySelector('footer div')
footer.prepend(document.querySelector('.firma').cloneNode(true))
function link(parent,label,url){
 const a=document.createElement('a')
 a.href=url
 a.textContent=label
 parent.append(a)
 return a
}
if(correo)link(footer,correo,'mailto:'+correo)
for(const [name,url] of Object.entries({Instagram:instagram,LinkedIn:linkedin}))
 if(/^https:\/\//.test(url))link(footer,name,url)
const section=document.querySelector('#proyectos')
for(const p of proyectos){
 if(!p.aprobado||!p.nombre||!p.foto||!/^https:\/\//.test(p.enlace))continue
 const img=new Image()
 img.src=p.foto
 img.alt=''
 const card=document.createElement('article')
 const title=document.createElement('h3')
 title.textContent=p.nombre
 card.append(img,title)
 link(card,'Quiero conocer los detalles',p.enlace).className='btn'
 section.querySelector('.fichas').append(card)
 document.querySelector('.actions .alt').href='#proyectos'
 section.hidden=false
}

const form=document.querySelector('form')
const fields=[...form.querySelectorAll('input,select,textarea')]
for(const field of fields){
 const error=document.createElement('small')
 error.id=field.name+'-error'
 field.setAttribute('aria-describedby',error.id)
 field.after(error)
}
function toggle(){
 const budget=form.elements.presupuesto
 budget.disabled=budget.parentElement.hidden=form.elements.objetivo.value==='Vender'
 form.querySelector('.selection').hidden=form.elements.zona.disabled||!form.elements.zona.value.trim()
}
form.elements.objetivo.addEventListener('change',toggle)
toggle()
const statusBox=form.querySelector('strong')
function validate(field){
 let error=''
 const value=field.value.trim()
 if(field.required&&!value)error='Completa este campo.'
 else if(field.type==='email'&&!field.validity.valid)error='Revisa tu correo electrónico.'
 else if(field.type==='tel'&&!/^\+[1-9]\d{7,14}$/.test(value.replace(/[ ()-]/g,'')))error='Usa +, código de país y número (8 a 15 dígitos).'
 document.getElementById(field.name+'-error').textContent=error
 field.setAttribute('aria-invalid',String(!!error))
 return !error
}
form.addEventListener('input',e=>{
 statusBox.textContent=''
 if(e.target.getAttribute('aria-invalid')==='true')validate(e.target)
})
function chatUrl(number){
 const labels={nombre:'Nombre',telefono:'WhatsApp',correo:'Correo',objetivo:'Objetivo',zona:'Zona',presupuesto:'Presupuesto',descripcion:'Descripción'}
 const lines=['Hola, Sara. Quisiera solicitar una consulta.','']
 Object.entries(labels).forEach(([name,label])=>{
  const field=form.elements[name]
  if(!field.disabled&&field.value.trim())lines.push(label+': '+field.value.trim())
 })
 return 'https://wa.me/'+number+'?text='+encodeURIComponent(lines.join('\n'))
}
form.addEventListener('submit',event=>{
 event.preventDefault()
 const invalid=fields.filter(field=>!field.disabled&&!validate(field))
 if(invalid.length)return invalid[0].focus()
 if(!/^[1-9]\d{7,14}$/.test(whatsapp)){
  statusBox.textContent='Modo vista previa. Falta configurar el número de WhatsApp. No se envió ninguna consulta.'
  return
 }
 window.location.assign(chatUrl(whatsapp))
})
form.querySelector('button').disabled=false



const areas = new Set(['Las Terrenas','Samaná','Punta Cana','Santo Domingo'])
const zone = form.elements.zona
const choices = document.querySelector('.opciones')
const panel = document.querySelector('#detalle')
const consult = panel.querySelector('a')
let active
function explore(name){
 if(active===name)return
 const animate = !!active && !matchMedia('(prefers-reduced-motion: reduce)').matches
 active=name
 const buttons=Array.from(choices.children)
 buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.textContent===name)))
 panel.querySelector('.indice').textContent='0'+(Array.from(areas.keys()).indexOf(name)+1)+' / 04'
 panel.querySelector('h3').textContent=name
 consult.textContent='Consultar sobre '+name
 if(animate)panel.firstElementChild.animate([{opacity:.55},{opacity:1}],{duration:200,easing:'ease-out'})
}
for(const name of areas.keys()){
 const button=document.createElement('button')
 button.type='button'
 button.textContent=name
 button.setAttribute('aria-label',name)
 button.setAttribute('aria-controls','detalle')
 button.addEventListener('click',()=>explore(name))
 choices.append(button)
 zone.list.append(new Option(name,name))
}
choices.addEventListener('keydown',event=>{
 const buttons=Array.from(choices.children)
 const index=buttons.indexOf(event.target)
 const next={ArrowDown:index+1,ArrowRight:index+1,ArrowUp:index-1,ArrowLeft:index-1,Home:0,End:buttons.length-1}[event.key]
 if(next===undefined)return
 event.preventDefault()
 const target=buttons[(next+buttons.length)%buttons.length]
 target.focus()
 target.click()
})
function reflectZone(){
 const name=zone.value.trim()
 document.querySelector('#elegida').textContent=name?'Zona elegida: '+name:''
 toggle()
 if(areas.has(name))explore(name)
}
zone.addEventListener('input',reflectZone)
form.querySelector('.selection a').addEventListener('click',event=>{
 event.preventDefault()
 zone.focus()
 zone.select()
})
consult.addEventListener('click',()=>{
 zone.value=active
 zone.dispatchEvent(new Event('input',{bubbles:true}))
})
explore('Las Terrenas')
reflectZone()
