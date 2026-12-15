const surprise=document.querySelector('#surprise')
const choices=document.querySelectorAll('a.game')
surprise.hidden=false
surprise.addEventListener('click',()=>{
  location.assign(choices[Math.floor(Math.random()*choices.length)].href)
})
