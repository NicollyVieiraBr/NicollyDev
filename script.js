function toggleMenu(){

const nav = document.getElementById("navLinks")

nav.classList.toggle("active")

}

AOS.init()

const ctx = document.getElementById('skillsChart')

new Chart(ctx,{

type:'radar',

data:{
labels:[
'HTML',
'CSS',
'JavaScript',
'React',
'Node',
'MongoDB'
],

datasets:[{
label:'Nível',
data:[90,85,80,70,65,60],
backgroundColor:'rgba(0,247,255,0.2)',
borderColor:'#00f7ff',
borderWidth:2
}]

},

options:{
plugins:{
legend:{
labels:{
color:'white'
}
}
},

scales:{
r:{
grid:{color:'#333'},
pointLabels:{color:'white'}
}
}

}

})




