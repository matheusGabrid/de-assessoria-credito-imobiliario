(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
var brl=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0});
var wa="https://wa.me/5513997502466?text=";
function num(id,min,max){var el=$(id),x=Number(el.value);return Number.isFinite(x)?Math.max(min,Math.min(max,x)):min}
function write(id,v){$(id).textContent=brl.format(Math.abs(v)<.0000001?0:v)}
function link(id,msg){$(id).href=wa+encodeURIComponent(msg.join("\n"))}
function monthly(r){return Math.pow(1+r/100,1/12)-1}
function payment(p,n,i,sys){return sys==="sac"?p/n+p*i:i===0?p/n:p*i/(1-Math.pow(1+i,-n))}
function totalPayments(p,n,i,sys){return sys==="sac"?p+p*i*(n+1)/2:payment(p,n,i,sys)*n}
function income(){
 var budget=num("income",0,10000000)*.30,own=num("cash",0,50000000),fg=num("incomeFgts",0,50000000),down=own+fg,n=Math.max(12,Math.round(num("incomeYears",1,35)*12)),r=num("incomeRate",0,30),i=monthly(r),sys=$("incomeSystem").value;
 var maximumLoan=budget/payment(1,n,i,sys),property=Math.max(0,Math.min(down+maximumLoan,down/.20)),loan=Math.max(0,property-down),first=payment(loan,n,i,sys);
 write("rendaTotal",property);write("incomeLoan",loan);write("incomeDown",down);write("incomePayment",budget);write("incomeFirst",first);
 link("rendaWhats",["Olá, Diego! Gostaria de uma análise de crédito para entender o valor do imóvel que posso comprar.","Valor do imóvel estimado: "+brl.format(property),"Financiamento estimado: "+brl.format(loan),"Prazo: "+n+" meses | Sistema: "+sys.toUpperCase(),"Entendo que a simulação é ilustrativa."]);
}
function custos(){
 var v=num("costValue",0,50000000),pct=num("costPct",0,100),down=v*pct/100,fg=Math.min(down,num("costFgts",0,50000000)),own=down-fg,itbi=v*num("costItbi",0,20)/100,docs=itbi+num("costRegistry",0,5000000)+num("costOthers",0,5000000),loan=v-down;
 write("custosTotal",own+docs);write("costDown",down);write("costOwn",own);write("costDocs",docs);write("costLoan",loan);
 link("custosWhats",["Olá, Diego! Gostaria de verificar os custos estimados para comprar um imóvel.","Valor do imóvel: "+brl.format(v),"Entrada total: "+brl.format(down),"Despesas preenchidas no simulador: "+brl.format(docs),"Recursos próprios estimados: "+brl.format(own+docs),"Entendo que os custos reais devem ser confirmados."]);
}
function porta(){
 var balance=num("portBalance",0,50000000),n=Math.max(1,Math.round(num("portMonths",1,420))),a=monthly(num("portCurrent",0,30)),b=monthly(num("portNew",0,30)),fees=num("portFees",0,5000000),sys=$("portSystem").value;
 var p1=payment(balance,n,a,sys),p2=payment(balance,n,b,sys),gross=totalPayments(balance,n,a,sys)-totalPayments(balance,n,b,sys),net=gross-fees;
 write("portTotal",net);write("portOldPay",p1);write("portNewPay",p2);write("portMonthly",p1-p2);write("portGross",gross);
 link("portWhats",["Olá, Diego! Gostaria de comparar as condições para uma possível portabilidade.","Prazo restante: "+n+" meses | "+sys.toUpperCase(),"Diferença estimada na parcela inicial: "+brl.format(p1-p2),"Diferença total estimada após despesas informadas: "+brl.format(net),"Entendo que esta comparação não representa CET nem proposta bancária."]);
}
function initPlanner(){
 var tabs=[].slice.call(document.querySelectorAll(".sim-mode button"));
 if(!tabs.length)return;
 function select(mode,focus){
 tabs.forEach(function(t){var sel=t.dataset.mode===mode;t.setAttribute("aria-selected",String(sel));t.tabIndex=sel?0:-1;$("panel-"+t.dataset.mode).hidden=!sel;if(sel&&focus)t.focus()});
 $("parcel-compare").hidden=mode!=="parcela";
 }
 tabs.forEach(function(t,i){t.addEventListener("click",function(){select(t.dataset.mode,false)});t.addEventListener("keydown",function(e){var target;if(e.key==="ArrowRight")target=tabs[(i+1)%tabs.length];if(e.key==="ArrowLeft")target=tabs[(i+tabs.length-1)%tabs.length];if(e.key==="Home")target=tabs[0];if(e.key==="End")target=tabs[tabs.length-1];if(target){e.preventDefault();select(target.dataset.mode,true)}})});
 document.querySelectorAll("[data-open-mode]").forEach(function(a){a.addEventListener("click",function(){select(a.dataset.openMode,false)})});
 ["panel-renda","panel-custos","panel-port"].forEach(function(panel,i){var calc=[income,custos,porta][i];$(panel).querySelectorAll("input,select").forEach(function(el){el.addEventListener("input",calc);el.addEventListener("change",function(){if(el.type==="number"){el.value=num(el.id,Number(el.min)||0,Number(el.max)||50000000)}calc()})});calc()});
}
initPlanner();
var pf=$("partnerForm");
if(pf){pf.addEventListener("submit",function(e){e.preventDefault();var name=$("partnerName").value.trim(),role=$("partnerRole").value,company=$("partnerCompany").value.trim(),city=$("partnerCity").value.trim();if(!name||!city){$("partnerMsg").textContent="Preencha seu nome e cidade.";return}var message=["Olá, Diego! Quero conhecer as parcerias da DE Assessoria.","Nome: "+name,"Perfil: "+role,company?"Empresa: "+company:"","Cidade: "+city].filter(Boolean).join("\n");$("partnerMsg").textContent="Mensagem preparada. Revise e envie no WhatsApp.";window.open(wa+encodeURIComponent(message),"_blank","noopener")})}
})();
