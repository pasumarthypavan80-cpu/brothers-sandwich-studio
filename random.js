function sampleIngredients(items,count){const pool=[...items];for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}return pool.slice(0,count)}
function randomSandwich(previous){
 const options=Object.fromEntries(categories.map(([key,,items])=>[key,items]));let next;
 for(let attempt=0;attempt<10;attempt++){
  next={bread:sampleIngredients(options.bread,1),protein:sampleIngredients(options.protein,1),fillings:sampleIngredients(options.fillings,2+Math.floor(Math.random()*3)),sauce:sampleIngredients(options.sauce,1)};
  if(JSON.stringify(next)!==JSON.stringify(previous))break;
 }return next;
}
const surprise=document.createElement('section');surprise.className='surprise-box';surprise.innerHTML='<div><div class="eyebrow">FEELING ADVENTUROUS?</div><h2>Let lunch surprise you.</h2><p>A fresh combination, picked just for this bite.</p></div><button class="primary" id="randomSandwich">🎲 Surprise me</button><p id="randomStatus" role="status"></p>';
$('.watch-banner').before(surprise);
$('#randomSandwich').onclick=()=>{state=randomSandwich(state);$('#name').value=sampleIngredients(['The happy accident','The lucky lunch','The wild card','The delicious detour','The unexpected bite'],1)[0];render();$('#randomStatus').textContent='Your random sandwich is ready! '+state.bread[0]+' with '+[...state.protein,...state.fillings,...state.sauce].join(', ')+'.';};
