const headerMenus = document.querySelectorAll('header a');
const planetsMenu = document.querySelectorAll('.planets-menu-with-details a');
const crewMenus = document.querySelectorAll('.dots a');
const technologyLinks = document.querySelectorAll('.techonology-menu-and-details a');
const technologyMenus = document.querySelectorAll('.techonology-menu-and-details li');
const overlay = document.querySelector('.overlay');
const modal = document.querySelector('.modal');
const hamburgerMenu = document.querySelector('.hamburger-menu');
const modalMenus = document.querySelectorAll('.modal a');
const closeBtn = document.querySelector('.modal button');

headerMenus.forEach((headerMenu)=>{
    if(headerMenu.href === window.location.href){
        headerMenu.classList.add('active');
        headerMenu.style.pointerEvents = 'none';
    }
})

planetsMenu.forEach((planetMenu)=>{
    if(planetMenu.href === window.location.href){
        planetMenu.classList.add('active-planets');
        planetMenu.style.pointerEvents = 'none';
    }
    headerMenus[1].classList.add('active');
})

crewMenus.forEach((crewMenu)=>{
    if(crewMenu.href === window.location.href){
        crewMenu.classList.add('active');
        crewMenu.style.pointerEvents = 'none';
    }
    headerMenus[2].classList.add('active');
})

technologyLinks.forEach((link)=>{
    if(link.href === window.location.href){
        link.classList.add('active');
        link.parentElement.classList.add('active');
    }
    headerMenus[3].classList.add('active');
})

technologyMenus.forEach((menu)=>{
    menu.addEventListener('click', (e)=>{
        const link = menu.querySelector('a');
        link.click();
    })
})

modalMenus.forEach((modalMenu)=>{
    if(modalMenu.href === window.location.href){
        modalMenu.classList.add('active');
        modalMenu.style.pointerEvents = 'none';
    }
})

hamburgerMenu.addEventListener('click', ()=>{
    modal.classList.add('active');
    overlay.classList.add('active');
    modal.classList.remove('leave');
    overlay.classList.remove('leave');
})

closeBtn.addEventListener('click', ()=>{
    modal.classList.remove('active');
    overlay.classList.remove('active');
    modal.classList.add('leave');
    overlay.classList.add('leave');
})

window.addEventListener('resize', ()=>{
    if(window.innerWidth > 750){
        overlay.style.display = 'none';
    } else {
        overlay.style.display = 'block';
    }
})


