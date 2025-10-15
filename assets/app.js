
function formatJPY(n){return new Intl.NumberFormat('ja-JP',{style:'currency',currency:'JPY',maximumFractionDigits:0}).format(n)}
function $(s,r=document){return r.querySelector(s)}
function getItems(){
  const msrp=window.PRICE_DATA.msrp;const items=[];
  for(const v of window.PRICE_DATA.variants){
    const colors=v.colors||{"全色":{}};
    for(const [color,map] of Object.entries(colors)){
      const per=[];
      for(const st of window.PRICE_DATA.stores){
        const c=map[st]; const p=(v.prices||[]).find(x=>x.store===st&&x.price_jpy!=null)?.price_jpy;
        const price = c!=null?c:p;
        if(price!=null) per.push({store:st,price});
      }
      if(!per.length) continue;
      per.sort((a,b)=>b.price-a.price);
      const top=per[0]; const m=msrp[v.sku];
      items.push({title:v.title,color,msrp:m,top,per});
    }
  }
  return items.sort((a,b)=> (b.top.price/b.msrp)-(a.top.price/a.msrp) || (b.top.price-a.top.price));
}
