"use strict";
const branches=["rf","rv","fundos"];
const productChapters=outgoing?{rf:"conciliacao",rv:"listados",fundos:"cotas"}:{rf:"conciliacao",fundos:"produtos",rv:"produtos"};
const params=new URLSearchParams(location.search);
for(const [id,name] of [["route","origem"],["product","produto"]]){
 const control=$(id),value=params.get(name);
 if([...control.options].some(option=>option.value===value))control.value=value;
}
function syncFilters(){
 const route=$("route").value;
 if(route==="manual")$("product").value="";
 $("product").hidden=route==="manual";
 const other=page==="fluxo"?"index":"fluxo";
 $("switchPage").href=`${other}.html?origem=${route}&produto=${$("product").value}`;
}
function inRoute(scope){
 const route=$("route").value, product=$("product").value;
 if(scope==="all")return true;
 if(scope==="externo")return route!=="origem";
 if(scope==="balcao")return route==="manual"||!product||product==="rf";
 if(route==="manual")return scope==="manual";
 if(scope==="digital")return true;
 if(branches.includes(scope))return !product||scope===product;
 return scope!=="manual"&&(route==="both"||route===scope);
}
