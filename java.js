const navbar=document.getElementById('navcenter')
const navclose=document.getElementById('nav_close')
const navToggle=document.getElementById('nav-toggle')
if(navToggle){
    navToggle.addEventListener('click',()=>{
        navbar.classList.add('Show-menu')
    })
}
if(navclose){
    navclose.addEventListener('click',()=>{
        navbar.classList.remove('Show-menu')

    })
}
