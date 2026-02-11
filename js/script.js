const menuList = document.querySelector('.header__nav-list')
const menuButton = document.querySelector('.nav__menu-btn')
const menuOverlay = document.querySelector('#menuOverlay')

menuButton.addEventListener('click', function() {
    menuList.classList.toggle('_active')
    menuOverlay.classList.toggle('_active')
    document.body.classList.toggle('menu-open')
})

menuOverlay.addEventListener('click', function() {
    menuList.classList.remove('_active')
    menuOverlay.classList.remove('_active')
    document.body.classList.remove('menu-open')
})