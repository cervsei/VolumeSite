const bars = document.querySelectorAll(".icon span")

setInterval(()=>{

bars.forEach(bar=>{
bar.style.height = (10 + Math.random()*20) + "px"
})

},400)