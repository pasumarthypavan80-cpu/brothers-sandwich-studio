function describeTaste(s){
 const selected=[...s.protein,...s.fillings,...s.sauce],text=selected.join(' ').toLowerCase(),notes=[];
 const has=re=>re.test(text);
 if(has(/turkey|chicken/))notes.push('mild, savory poultry');
 if(has(/ham|bacon|salami|pepperoni/))notes.push('salty, smoky richness');
 if(has(/beef|steak|mushroom/))notes.push('deep, savory flavor');
 if(has(/tofu/))notes.push('a mild, mellow base from the tofu');
 if(has(/cheddar|gouda/))notes.push('a rich, sharp cheesy bite');
 if(has(/swiss/))notes.push('a gentle nuttiness from the Swiss');
 if(has(/mozzarella|feta|cream cheese/))notes.push('creamy cheese');
 if(has(/tomato/))notes.push('juicy sweetness and a little acidity');
 if(has(/avocado/))notes.push('buttery avocado');
 if(has(/mustard|pickle/))notes.push('a bright, tangy kick');
 if(has(/jalape|chili|chilli|sriracha|hot sauce/))notes.push('a spicy finish');
 if(has(/pesto|basil/))notes.push('fragrant, herby flavor');
 if(has(/hummus|tahini/))notes.push('earthy, nutty creaminess');
 if(has(/onion|arugula|rocket|radish/))notes.push('a fresh, peppery bite');
 if(has(/mayo|ranch/))notes.push('a creamy finish');
 const bread={Sourdough:'Tangy sourdough brings a chewy bite.', 'Whole wheat':'Whole wheat adds a nutty, hearty bite.', 'White bread':'Soft white bread adds a mild, slightly sweet base.',Rye:'Rye adds an earthy, distinctive flavor.'}[s.bread[0]]||'The bread brings everything together.';
 const texture=has(/lettuce|cucumber|pickle|carrot|cabbage/)?'Fresh vegetables add a crisp crunch.':has(/spinach|kale/)?'Leafy greens add a tender, fresh texture.':'';
 const unknown=selected.filter(x=>!(/turkey|chicken|ham|bacon|salami|pepperoni|beef|steak|mushroom|tofu|cheddar|gouda|swiss|mozzarella|feta|cream cheese|tomato|avocado|mustard|pickle|jalape|chili|chilli|sriracha|hot sauce|pesto|basil|hummus|tahini|onion|arugula|rocket|radish|mayo|ranch|lettuce|cucumber|carrot|cabbage|spinach|kale/i).test(x));
 const join=xs=>xs.length<2?xs.join(''):xs.slice(0,-1).join(', ')+' and '+xs.at(-1);
 return {description:[bread,notes.length?'Expect '+join(notes)+'.':selected.length?'The fillings give this sandwich its character.':'With just bread, expect a simple, bread-forward bite.',texture].filter(Boolean).join(' '),unknown};
}
const tasteBox=document.createElement('section');tasteBox.className='taste-box';tasteBox.setAttribute('aria-label','Sandwich taste description');tasteBox.innerHTML='<div class="eyebrow">YOUR FIRST BITE</div><h3>How will it taste?</h3><p id="tasteDescription"></p><p id="tasteCaveat" class="taste-caveat"></p>';
$('.preview-bottom').append(tasteBox);
function updateTaste(){const result=describeTaste(state);$('#tasteDescription').textContent=result.description;$('#tasteCaveat').textContent='A flavor estimate based on your ingredients; seasoning and preparation will change the taste.'+(result.unknown.length?' Extra ingredients not assessed: '+result.unknown.join(', ')+'.':'');}
const renderBeforeTaste=render;render=function(){renderBeforeTaste();updateTaste()};updateTaste();
