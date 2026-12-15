const stars=document.querySelector('.stars')
let seed=276
const random=()=>((seed=seed*16807%2147483647)/2147483647)
for(let i=0;i<105;i++){
  const star=document.createElement('i')
  const size=i%11===10?5+9*random():.8+1.6*random()
  star.style.cssText='left:'+random()*64+'%;top:'+random()*100+'%;width:'+size+'px;height:'+size+'px;opacity:'+(.19+.78*random())+';animation-delay:-'+random()*10+'s'
  stars.append(star)
}
const surprise=document.querySelector('#surprise')
const choices=document.querySelectorAll('.game:not(.light)')
surprise.hidden=false
surprise.addEventListener('click',()=>{
  location.assign(choices[Math.floor(Math.random()*choices.length)].href)
})
