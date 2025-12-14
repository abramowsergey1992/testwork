document.querySelectorAll('.menu__first-link').forEach((link)=>{
	if(link.closest('li').querySelector('.menu__first-link')){
		link.addEventListener('click',(e)=>{
			if(link.getAttribute('href')[0]=='#'){
				e.preventDefault()
				document.querySelectorAll('.menu__first-link').forEach((link2)=>{
					link2.classList.remove('_active')
					link2.classList.add('_not-active')
				})
				link.classList.add('_active')
				link.classList.remove('_not-active')
				document.querySelectorAll('.menu-second').forEach((link2)=>{
					link2.classList.remove('_display')
					link2.classList.remove('_animate')
				})
				link.closest('li').querySelector('.menu-second').classList.add('_display')
				setTimeout(()=>{
					link.closest('li').querySelector('.menu-second').classList.add('_animate')
				
				},10)
			}
		})
	}

	
})

document.querySelectorAll('.menu').forEach((popup) => {
	const closeBtn = popup.querySelectorAll('.menu__close');
	closeBtn.forEach((btn) => {
		btn.addEventListener('click', (e) => {
			popup.classList.remove('_animate');
			setTimeout(() => {
				popup.classList.remove('_display');
				document.body.classList.remove('_no-scroll');
			}, 300);
		});
	})
})

document.querySelectorAll('.header__burger').forEach((btn) => {
	btn.addEventListener('click', (e) => {
		document.querySelector('.menu').classList.add('_display');
		setTimeout(() => {
			document.querySelector('.menu').classList.add('_animate');
		}, 10);
		document.body.classList.add('_no-scroll');
	})
})