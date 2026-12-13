const el=id=>document.getElementById(id)
const slugs=['digitais','eletricos','eletronicos']
const sem='2027-1'
let progresso={}
try{progresso=JSON.parse(localStorage.getItem(sem)||'{}')}catch{}
function render(){
 const [rota,slug,num]=location.hash.slice(1).split('/')
 const i=slugs.indexOf(slug),j=Number(num)-1
 const dentro=rota==='ensino'
 el('perfil').hidden=dentro
 const area=el('portal')
 area.hidden=!dentro
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(rota||'sobre')))
 if(!dentro){document.title='Etiane Oliveira Ponciano de Carvalho';if(rota)el(rota)?.scrollIntoView();return}
 const url='#ensino/'+slug
 const titulo=cursos[i]||'Disciplinas'
 const total=k=>aulas[k].filter((_,m)=>progresso[k+'-'+m]).length
 document.title=titulo+' · Etiane Carvalho'
 area.innerHTML='<a href="#sobre">← Sobre mim</a>'+(i>=0?'　/　<a href="#ensino">Disciplinas</a>':'')+'<h1>'+titulo+'</h1><p>Semestre 2027/1 · Proposta de estudo de 16 semanas. Material complementar sujeito à revisão docente.</p>'
 if(i<0){
 area.innerHTML+='<div class="grade">'+cursos.map((nome,k)=>'<a class="curso" href="#ensino/'+slugs[k]+'"><small>0'+(k+1)+'</small><h3>'+nome+'</h3><p>'+aulas[k].map(a=>a[0]).slice(0,3).join(' · ')+'</p><progress max="8" value="'+total(k)+'"></progress><span>'+total(k)+' de 8 módulos concluídos</span><b>Acessar disciplina →</b></a>').join('')+'</div><p>O progresso fica salvo neste navegador.</p>'
 }else{
 const menu=aulas[i].map(([t],m)=>'<a class="'+(m===j?'atual':'')+'" href="'+url+'/'+(m+1)+'">'+(progresso[i+'-'+m]?'✓ ':String(m+1).padStart(2,'0')+'　')+t+'</a>').join('')
 if(!aulas[i][j])area.innerHTML+='<h3>Plano de estudos · '+total(i)+'/8</h3><div class="plano">'+menu+'</div>'
 else{
 const [t,teoria,ex,q,...rest]=aulas[i][j],key=i+'-'+j,correct=Number(gabarito[i][j])
 area.innerHTML+='<div class="leitura"><aside><a href="'+url+'">← Plano de estudos</a>'+menu+'</aside><div><small>SEMANAS '+(2*j+1)+' E '+(2*j+2)+'</small><h2>'+t+'</h2><p>'+teoria+'</p><div class="ex"><b>Exemplo resolvido</b><p>'+ex+'</p></div><h3>Quiz</h3><p>'+q+'</p>'+rest.slice(0,3).map((v,m)=>'<button class="op">'+ 'ABC'[m]+'　'+v+'</button>').join('')+'<p role="status" id="retorno"></p><a class="btn" href="'+(j===7?url:url+'/'+(j+2))+'">'+(j===7?'Voltar ao plano':'Próximo módulo →')+'</a></div></div>'
 const opts=[...area.querySelectorAll('.op')]
 opts.forEach((o,m)=>o.onclick=()=>{
 const ok=m===correct
 opts.forEach(x=>x.className='op')
 o.classList.add(ok?'certo':'erro')
 el('retorno').textContent=(ok?'Correto! ':'Revise a resposta. ')+rest[3]+(ok?'':' Tente novamente.')
 if(ok){progresso[key]=true;try{localStorage.setItem(sem,JSON.stringify(progresso))}catch{el('retorno').textContent+=' Progresso salvo só nesta sessão.'}area.querySelector('.atual').textContent='✓ '+t}
 })
 }}
 window.scrollTo({top:0,behavior:'instant'})
}
window.addEventListener('hashchange',render)
if(!location.hash || location.hash==='#inicio')history.replaceState(null,'','#sobre')
render()
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
el('busca').oninput=e=>{
 const rows=[...document.querySelectorAll('#publicacoes .row')]
 rows.forEach(r=>r.hidden=!norm(r.textContent).includes(norm(e.target.value)))
 el('vazio').hidden=rows.some(r=>!r.hidden)
}

document.querySelectorAll('.copiar').forEach(btn=>{
 const a=btn.previousElementSibling
 const name=a.href.includes('linkedin')?'LinkedIn':'Lattes'
 btn.setAttribute('aria-label','Copiar link do '+name)
 btn.onclick=async()=>{
 const field=el('manual11'),status=el('aviso11')
 field.hidden=true
 try{
 await navigator.clipboard.writeText(a.href)
 status.textContent='Link do '+name+' copiado. Cole na barra de endereço do navegador.'
 }catch{
 field.value=a.href;field.hidden=false;field.focus();field.select()
 status.textContent='Selecione e copie o endereço do '+name+' abaixo.'
 }
 }
})
