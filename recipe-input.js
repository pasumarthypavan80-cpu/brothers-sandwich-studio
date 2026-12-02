const importer=document.createElement('section');
importer.className='group recipe-import';
importer.innerHTML=`<div class="eyebrow">ALREADY HAVE A RECIPE?</div><h3 style="margin:10px 0">Show us your sandwich.</h3><label for="recipeInput" style="display:block;font-size:13px;margin-bottom:10px">Paste a recipe or ingredient list to build its model.</label><textarea id="recipeInput" rows="4" placeholder="2 slices sourdough, turkey, cheddar, lettuce, tomato and mayo"></textarea><p style="font-size:12px;color:#6d7565;margin:8px 0">Recognizes the ingredients available below. Quantities and layer order are illustrative. Other ingredients are not modeled.</p><button class="primary wide" id="visualizeRecipe">Show my sandwich ↗</button><p id="importStatus" role="status" style="font-size:12px;margin-bottom:0"></p><hr style="border:0;border-top:1px solid #dedfd4;margin:25px 0"></div>`;
$('.panel').prepend(importer);
const aliases={'Sourdough':['sourdough'],'Whole wheat':['whole wheat','whole grain','wholemeal','wheat bread'],'White bread':['white bread','white toast'],'Rye':['rye'],'Turkey':['turkey'],'Chicken':['chicken'],'Ham':['ham'],'Tofu':['tofu'],'Cheddar':['cheddar'],'Swiss':['swiss','emmental'],'Lettuce':['lettuce','romaine','iceberg'],'Spinach':['spinach'],'Tomato':['tomato','tomatoes'],'Avocado':['avocado','avocados'],'Cucumber':['cucumber','cucumbers'],'Onion':['onion','onions'],'Mayo':['mayo','mayonnaise'],'Mustard':['mustard'],'Pesto':['pesto']};
function parseRecipe(text){
 const normalized=text.toLowerCase().replace(/[-–]/g,' ');
 const found=Object.keys(aliases).filter(item=>aliases[item].some(alias=>new RegExp('\\b'+alias+'\\b').test(normalized)));
 const next={bread:[],protein:[],fillings:[],sauce:[]};
 categories.forEach(([key,,items])=>next[key]=items.filter(x=>found.includes(x)));
 const assumedBread=!next.bread.length;if(assumedBread)next.bread=['White bread'];else next.bread=next.bread.slice(0,1);
 return {next,found,assumedBread};
}
$('#visualizeRecipe').onclick=()=>{
 const text=$('#recipeInput').value.trim();
 if(!text){$('#importStatus').textContent='Paste your sandwich recipe first.';$('#recipeInput').focus();return;}
 const {next,found,assumedBread}=parseRecipe(text);
 if(!found.length){$('#importStatus').textContent='No supported ingredients found. Try a recipe with ingredients such as turkey, tofu, cheddar, tomato or avocado. Your current sandwich is unchanged.';return;}
 state=next;$('#name').value='My recipe sandwich';render();
 $('#importStatus').textContent='Model updated. Recognized: '+found.join(', ')+'.'+(assumedBread?' White bread was added because no supported bread was specified.':'')+' Only recognized ingredients are shown; adjust them below.';
 $('.preview').scrollIntoView({behavior:'smooth',block:'start'});
};
// Procedural food details keep every selected ingredient independently visible.
function addFoodDetails(){
 const bread=$('.bread-top');if(!bread||bread.querySelector('.crumbs'))return;
 const crumbs=document.createElement('div');crumbs.className='crumbs';
 for(let i=0;i<48;i++){const seed=document.createElement('i');seed.style.cssText=`left:${8+(i*37%84)}%;top:${12+(i*23%62)}%;transform:rotate(${i*43%180}deg);opacity:${.35+(i%5)*.12}`;crumbs.append(seed)}bread.append(crumbs);
 document.querySelectorAll('.tomato,.cucumber').forEach(layer=>{for(let i=0;i<4;i++){const slice=document.createElement('i');slice.className='food-slice';slice.style.left=(i*24-1)+'%';slice.style.transform=`rotate(${i%2?8:-6}deg)`;layer.append(slice)}});
 document.querySelectorAll('.turkey,.ham,.chicken,.tofu').forEach(layer=>{for(let i=0;i<5;i++){const fold=document.createElement('i');fold.className='fold';fold.style.left=(i*20)+'%';fold.style.transform=`rotate(${i%2?8:-7}deg)`;layer.append(fold)}});
}
const foodObserver=new MutationObserver(addFoodDetails);foodObserver.observe($('#stack'),{childList:true});addFoodDetails();
