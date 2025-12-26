Fancybox.bind('[data-fancybox]', {
   // Your custom options
})

// const mixer = mixitup('.works__gallery')



// -----------------------------

const burger = document.querySelector('.header__burger')



burger.addEventListener('click', () => {
   document.body.classList.toggle('menu-open')
})


