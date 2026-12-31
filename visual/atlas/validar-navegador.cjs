const assert=require("node:assert/strict");
const {spawn}=require("node:child_process");
const fs=require("node:fs");
const os=require("node:os");
const path=require("node:path");
const {pathToFileURL}=require("node:url");
const {setTimeout:wait}=require("node:timers/promises");

// Chrome DevTools por pipe: perfil temporário, sem porta de depuração nem servidor HTTP.
const executable=process.env.CHROME_PATH||"C:/Program Files/Google/Chrome/Application/chrome.exe";
assert(fs.existsSync(executable),"Defina CHROME_PATH para Chrome ou Edge.");
const profile=fs.mkdtempSync(path.join(os.tmpdir(),"stvm-browser-"));
const browser=spawn(executable,["--headless","--no-first-run","--disable-background-networking",
 "--disable-sync","--no-default-browser-check","--remote-debugging-pipe","--user-data-dir="+profile],
 {stdio:["ignore","ignore","ignore","pipe","pipe"]});
const pending=new Map(),errors=[];
let sequence=0,sessionId,buffer="";
browser.stdio[4].setEncoding("utf8");
browser.stdio[4].on("data",data=>{
 buffer+=data;
 let end;
 while((end=buffer.indexOf("\0"))>=0){
  const msg=JSON.parse(buffer.slice(0,end));
  buffer=buffer.slice(end+1);
  if(msg.id){
   pending.get(msg.id)(msg);
   pending.delete(msg.id);
  }
  if(msg.method==="Runtime.exceptionThrown")errors.push(msg.params.exceptionDetails.exception?.description||msg.params.exceptionDetails.text);
  if(msg.method==="Runtime.consoleAPICalled"&&msg.params.type==="error")errors.push(msg.params.args[0].description||"console.error");
  if(msg.method==="Network.requestWillBeSent"&&/^https?:/.test(msg.params.request.url))errors.push("Acesso externo");
 }
});
function send(method,params={}){
 return new Promise((resolve,reject)=>{
  const id=++sequence;
  pending.set(id,msg=>msg.error?reject(msg.error):resolve(msg.result));
  browser.stdio[3].write(JSON.stringify({id,sessionId,method,params})+"\0");
 });
}
async function js(expression){
 const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true,userGesture:true});
 if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
 return r.result.value;
}
async function until(expression){
 for(let i=0;i<100;i++){
  assert.deepEqual(errors,[]);
  if(await js(expression))return;
  await wait(60);
 }
 throw Error(expression);
}
async function open(page){
 const url=new URL(page,pathToFileURL(path.join(__dirname,"index.html"))).href;
 await send("Page.navigate",{url});
 await until(`location.href===${JSON.stringify(url)}&&document.readyState==="complete"&&document.querySelector("footer")!==null`);
 await until(`!!document.getElementById("bell")`);
 assert(await js(`document.querySelectorAll('#bell').length===1&&document.getElementById("noticePanel").hidden`),page);
 assert.equal(await js("document.documentElement.scrollWidth-document.documentElement.clientWidth"),0,page);
}
async function checkDiagram(area){
 await open(area+"/index.html");
 assert(await js(`!$('issueLayer').checked&&!document.querySelector('.issue-marker')`));
 assert(await js("document.querySelectorAll('.stop').length>=9"));
 await js("document.querySelector('.zoom-in').click()");
 await until("!!chosen");
 await js(`$('closePanel').click();$('mode').value='codigo';$('route').value='both';setLevel('arquitetura','','todos')`);
 // A entrada manual no NoMe é um seletor próprio, não faz parte de "Origem e destino".
 if(area==="entrada"){
  await js(`window.digitalIds=[...visibleNodes.keys()];$('route').value='manual';showMap('','todos')`);
  assert.equal(await js("new Set([...digitalIds,...visibleNodes.keys()]).size"),172);
  await js(`$('route').value='both';showMap('','todos')`);
 }else assert.equal(await js("visibleNodes.size"),158);
 await js(`$('stage').querySelector('.node-main').click();$('stage').querySelectorAll('.node-main')[1].click()`);
 assert(await js(`chosen===$('stage').querySelectorAll('.node-main')[1].dataset.inspect`));
 await js(`$('viewport').click()`);
 assert(await js(`$('inspector').hidden`));
 await js(`$('stage').querySelector('.connection').dispatchEvent(new PointerEvent('pointerover',{bubbles:true}))`);
 assert(await js(`!!document.querySelector('.edge-focus')&&!!document.querySelector('.edge-target')`));
 await js(`$('stage').querySelector('[data-collapse]').click()`);
 assert(await js("collapsed.size===1"));
 await js(`$('stage').querySelector('[data-collapse]').click();$('plus').click()`);
 assert(await js(`parseInt($('scale').textContent)>100`));
 await js(`$('minus').click();$('fit').click();$('scale').click();$('center').click();$('miniToggle').click()`);
 assert(await js(`$('mini').hasAttribute('hidden')`));
 await js(`$('miniToggle').click();$('full').click()`);
 await until(`$('full').getAttribute('aria-pressed')==='true'`);
 await wait(100);
 const [x,y]=await js(`(()=>{const box=$('viewport').getBoundingClientRect();return [box.left+6,box.top+130]})()`);
 for(const [type,dy] of [["mousePressed",0],["mouseMoved",-70],["mouseReleased",-70]])
  await send("Input.dispatchMouseEvent",{type,x,y:y+dy,button:"left",buttons:type==="mouseReleased"?0:1,clickCount:1});
 assert(await js(`$('viewport').scrollTop>0`));
 await js(`$('full').click()`);
 await until(`$('full').getAttribute('aria-pressed')==='false'`);
 await js(`$('mode').value='b3';showMap()`);
 assert(await js("visibleNodes.size>0&&[...visibleNodes.values()].every(x=>x.expected)"));
 await js(`$('mode').value='comparar';setLevel('processamento','','todos')`);
 assert(await js(`!!document.querySelector('.node-norm')&&!!document.querySelector('.halt')`));
 if(area==="entrada")return;
 await js(`$('product').value='rv';$('product').onchange()`);
 await until(`currentChapter==='listados'&&visibleNodes.has('bolsa-callback')`);
 await js(`$('product').value='';$('mode').value='codigo';showMap('','todos')`);
 await js(`$('severity').value='no';showMap('','todos')`);
 assert.deepEqual(await js(`[...visibleNodes.keys()].filter(id=>!id.startsWith('stop-'))`),["fecho-cedo"]);
 await js(`resetLayers();showMap('','todos')`);
 await js(`$('mapSearch').value="solicitations";$('mapSearch').oninput()`);
 assert(await js(`!!document.querySelector('[data-search-id="balcao-post"]')`));
 await js(`inspectBox('prazo-consultar','regra')`);
 assert(await js(`$('panelBody').innerText.includes('finalStatusName')&&$('panelBody').innerText.includes('b3i-portability-status-sync.use-case.ts')&&!$('panelBody').innerText.includes('quatro horas')`));
 for(const origin of ["b3","destino"]){
  await open(`saida/index.html?origem=${origin}&elo=convite-web`);
  await until("chosen==='convite-web'");
  await js(`inspectBox('convite-web','diagnostico')`);
  assert.equal(await js(`$('panelBody').querySelector('[href^="diagnostico.html"]').hash`),"#"+origin);
 }
 await open("saida/index.html?caso=fundo");
 await until("chosen==='fecho-cedo'");
 await js(`$('compareCase').value='listado';$('compareCase').onchange()`);
 assert(await js(`$('caseSummary').innerText.includes('TRANSFERRED')&&$('caseSummary').innerText.includes('REJECTED')`));
 await open("saida/index.html?caso=balcao");
 await until("chosen==='nome-consultar'");
 await js(`$('compareCase').value='fundo';$('compareCase').onchange()`);
 await js(`showMap('','todos')`);
 for(const [key,state] of [["cotas-validar","falha"],["fecho-cedo","alerta"],["cotas-resposta","registro"]]){
  assert(await js(`$('box-${key}').querySelector('.signal.${state}').innerText.includes('B · ')&&$('box-${key}').innerText.includes('${state} ·')`));
 }
 const previous=await js(`$('caseSummary').innerHTML`);
 assert(previous.includes("REJECTED")&&previous.includes("falha"));
 const upload=elo=>js(`(async()=>{const elo=${JSON.stringify(elo)};
  const t=new DataTransfer();t.items.add(new File([JSON.stringify([{elo,hora:'08:00:00',estado:'registro'}])],'teste.json'));
  $('caseFile').files=t.files;await $('caseFile').onchange();
 })()`);
 await upload("abrir-pedido");
 assert.equal(await js(`$('caseSummary').innerHTML`),previous);
 assert(await js(`importError.innerText.includes('inválido')&&$('compareCase').value==='fundo'&&$('evidence').value==='balcao'`));
 await upload("pedido-api");
 assert(await js(`!importError.textContent&&$('evidence').value==='localA'`));
 await js(`document.querySelector('.map-shell').requestFullscreen=()=>Promise.reject(Error());$('full').click()`);
 await until(`document.querySelector('.map-shell').classList.contains('maximized')`);
 await js(`document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))`);
 assert(await js(`!document.querySelector('.map-shell').classList.contains('maximized')`));
}
async function checkIssues(width){
 await open("problemas/index.html");
 if(width===1440){
  const urls=await js(`Array.from(document.querySelectorAll('#issues a[href*="elo="]'),a=>a.getAttribute('href').slice(3))`);
  for(const url of urls){
   await open(url);
   await until(`typeof chosen!=="undefined"&&chosen===params.get("elo")`);
   assert(await js(`$('panelBody').querySelector(".issue-note a").hash==="#"+params.get("problema")`),url);
  }
  await open("problemas/index.html");
 }
 await js(`$('query').value='PortabilityAccountResolver';render();$('bell').click();document.querySelector('[data-notice="M19"]').focus()`);
 assert(await js(`!$('M19')&&document.activeElement.dataset.notice==='M19'`));
 await send("Input.dispatchKeyEvent",{type:"keyDown",key:"Enter",code:"Enter",text:"\r",windowsVirtualKeyCode:13});
 await send("Input.dispatchKeyEvent",{type:"keyUp",key:"Enter",code:"Enter",windowsVirtualKeyCode:13});
 await until(`$('M19')?.open&&document.activeElement===$('M19').querySelector("summary")`);
 await js(`$('query').value="ebvmf0307";$('query').dispatchEvent(new Event("input",{bubbles:true}))`);
 assert(await js(`$('issues').children.length===1&&!!$('M19')&&!$('M19').querySelector("a[href*='elo=']")`));
 await js(`$('filter-scope').value="Entrada";render()`);
 assert(await js(`$('issues').innerText.includes("Nenhum problema")`));
 await js(`$('issueFilters').reset()`);
 await until(`!!$('C1')&&!!$('C2')`);
 assert.equal(await js(`document.querySelectorAll('#issues > details').length`),20);
 await js(`$('filter-scope').value='Entrada';$('filter-product').value='RV';$('filter-apps').value='Renda Variável';$('filter-status').value='Divergência comprovada';render()`);
 assert(await js(`$('issues').innerText.includes('Nenhum problema')`));
 await js(`$('filter-scope').value='Saída';render()`);
 assert(await js(`!!$('FIX04')&&$('issues').children.length===1`));
 await js(`$('issueFilters').reset()`);
 await until(`!!$('A13')`);
 await js(`$('A5').open=true`);
 assert(await js(`$('A5').innerText.includes("cinco pedidos")&&!$('A5').innerText.includes("PortabilityAccountResolver")`));
 await js(`$('A5').querySelector('details').open=true`);
 assert(await js(`$('A5').innerText.includes("PortabilityAccountResolver")`));
 await js(`$('A13').open=true;$('A15').open=true;$('M19').open=true`);
 assert.equal(await js("document.documentElement.scrollWidth-document.documentElement.clientWidth"),0);
 await open("problemas/index.html#A21");
 assert(await js(`$('A21').open&&$('A21').innerText.includes("161 entradas")`));
 await js(`$('A21').querySelector('a[href*="elo=rv-revisao"]').click()`);
 await until(`typeof chosen!=="undefined"&&chosen==="rv-revisao"`);
 assert(await js(`$('issueLayer').checked&&!!$('panelBody').querySelector('[data-panel="prd"][aria-pressed="true"]')`));
 assert(await js(`!!$('panelBody').querySelector('a[href$="#A21"]')`));
 await js(`$('issueLayer').click()`);
 assert(await js(`!document.querySelector('.issue-marker')`));
 await js(`$('issueLayer').click();document.querySelector('[data-issue="rv-revisao"]').click()`);
 assert(await js(`$('panelBody').innerText.includes("A21")`));
 await js(`$('panelBody').querySelector('a[href$="#A21"]').click()`);
 await until(`document.getElementById("A21")?.open`);
 await open("entrada/index.html?elo=rv-receber&problema=A21");
 await until(`typeof chosen!=="undefined"&&chosen==="rv-receber"`);
 assert(await js(`$('panelBody').innerText.includes("161 entradas")&&$('panelBody').innerText.includes("linha do tempo individual")&&!$('panelBody').innerText.includes("Não há registro vinculado")`));
 await open("saida/index.html?elo=mensagem-status");
 await until(`typeof chosen!=="undefined"&&chosen==="mensagem-status"`);
 const before=await js(`[$('stage').offsetHeight,$('box-mensagem-status').offsetTop,$('box-mensagem-status').className.split(" ")[1]]`);
 await js(`$('issueLayer').click()`);
 assert.equal(await js(`document.querySelectorAll('[data-issue="mensagem-status"]').length`),1);
 assert.equal(await js(`document.querySelector('[data-issue="mensagem-status"]').textContent`),"⚠ 2");
 assert.deepEqual(await js(`[$('stage').offsetHeight,$('box-mensagem-status').offsetTop,$('box-mensagem-status').className.split(" ")[1]]`),before);
 await js(`document.querySelector('[data-issue="mensagem-status"]').focus()`);
 assert.equal(await js("document.activeElement.dataset.issue"),"mensagem-status");
 await send("Input.dispatchKeyEvent",{type:"keyDown",key:"Enter",code:"Enter",text:"\r",windowsVirtualKeyCode:13});
 await send("Input.dispatchKeyEvent",{type:"keyUp",key:"Enter",code:"Enter",windowsVirtualKeyCode:13});
 await until(`$('panelBody').querySelectorAll('.issue-note').length===2`);
}
async function test(){
 const {targetId}=await send("Target.createTarget",{url:"about:blank"});
 sessionId=(await send("Target.attachToTarget",{targetId,flatten:true})).sessionId;
 for(const domain of ["Runtime","Network","Page"])await send(domain+".enable");
 for(const width of [1440,1024,390]){
  await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:false});
  await open("index.html");
  await until(`!!document.getElementById("bell")`);
  assert.equal(await js(`document.querySelector("#bell b").textContent`),"20");
  await js(`document.getElementById("bell").focus();document.getElementById("bell").click();document.querySelector('[data-notice="FIX04"]').click()`);
  assert(await js(`document.querySelector('[data-notice="FIX04"]').parentElement.querySelectorAll("a").length===4`));
  assert(await js(`document.getElementById("noticePanel").getBoundingClientRect().left>=0&&document.documentElement.scrollWidth===document.documentElement.clientWidth`));
  await send("Input.dispatchKeyEvent",{type:"keyDown",key:"Escape",code:"Escape",windowsVirtualKeyCode:27});
  await until(`document.getElementById("noticePanel").hidden&&document.activeElement.id==="bell"`);
  await js(`document.getElementById("bell").click();document.querySelector("main").click()`);
  assert(await js(`document.getElementById("noticePanel").hidden`));
  await js(`document.getElementById("bell").click();document.querySelector('[data-notice="A5"]').click()`);
  await until(`typeof chosen!=="undefined"&&chosen==="prazo-recusar"`);
  assert(await js(`$('panelBody').innerText.includes("cinco pedidos de saída")&&$('panelBody').innerText.includes("570 registros")`));
  await open("index.html");
  assert(await js(`!!document.querySelector('a[href="problemas/index.html"]')`));
  await checkIssues(width);
  await open("index.html");
  assert.equal(await js("document.querySelectorAll('.launch').length"),2);
  for(const area of ["entrada","saida"]){
   for(const page of ["guia","producao","diagnostico","b3","fluxo"]){
    await open(`${area}/${page}.html`);
    assert.equal(await js(`document.querySelectorAll("nav a").length`),6);
    if(page==="diagnostico"||page==="b3"){
     assert.equal(await js(`document.querySelectorAll('#results .plain-lead').length`),24);
     assert.equal(await js(`$('results').children.length`),24);
     if(area==="entrada"){
      const term=page==="b3"?"webhookStatusDestination":"duplo comando";
      await js(`$('find').value='${term}';list()`);
      assert(await js(`$('results').innerText.includes('${term}')`));
     }
     await js(`$('expand').click();$('find').value="0004";list()`);
     assert(await js(`!!$('results').querySelector("details")`));
    }
    if(page==="producao"){
     assert(await js(`document.querySelector('.sheet h2').innerText.includes('enviou o aviso de sucesso')`));
     assert.equal(await js(`document.querySelectorAll('.case-reading').length`),area==="entrada"?2:7);
     await js(`document.querySelector('.incident .technical').open=true`);
     assert(await js(`document.querySelector('.incident .technical').innerText.includes("0004")`));
    }
    if(page==="fluxo"){
     await until("document.querySelector('.check')!==null");
     if(area==="entrada")assert(await js(`$('elo-abrir-invalido').querySelector('h3').textContent.startsWith("E se")&&$('elo-abrir-invalido').innerText.includes("código esperado, 200")`));
     assert(await js(`!!document.querySelector('.hop .plain-lead')&&!document.querySelector('.hop .technical').open`));
     await js(`document.querySelector('.hop .technical summary').click()`);
     assert(await js(`document.querySelector('.hop .technical').open&&!!document.querySelector('.hop .technical code')`));
     await js(`document.querySelector('.check').click()`);
     assert(await js(`!!document.querySelector('.review:not([hidden])')`));
     await js(`$('traceFind').value="custody/portability/";refresh()`);
     assert(await js(`!!document.querySelector('.hop .technical[open]')`));
     if(area==="saida"){
      await js(`$('traceFind').value="cessiónaria";refresh()`);
      assert(await js(`!!$('elo-cotas-selecionar')`));
      await js(`$('traceFind').value='';$('modality').value='total';refresh()`);
      assert(await js(`!!$('elo-fecho-total')&&!$('elo-recusa-item')`));
      await js(`$('product').value='fundos';$('medium').value='HTTP';refresh()`);
      assert(await js(`!!$('elo-cotas-post')&&!$('elo-bolsa-callback')&&!$('elo-notificar-fila')`));
     }
    }
    assert.equal(await js("document.documentElement.scrollWidth-document.documentElement.clientWidth"),0,`${area}/${page} ${width}`);
   }
   await checkDiagram(area);
   console.log(`${area} · ${width}px OK`);
  }
 }
 assert.deepEqual(errors,[]);
}
test().catch(e=>{console.error(e);process.exitCode=1}).finally(async()=>{
 await send("Browser.close").catch(()=>browser.kill());
});
