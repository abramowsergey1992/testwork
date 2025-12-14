window.onscroll = function () {
	headerScroll();
};
	headerScroll();
const header = document.querySelector(".header");
let scrollPrev = window.scrollY;
// var sticky = header.offsetTop;

function headerScroll() {
	if (window.scrollY > 50) {

		header?.classList.add("_scroll");
		if (scrollPrev > window.scrollY) {
			header?.classList.add("_view");
		} else {
			header?.classList.remove("_view");
		}
	} else {
		header?.classList.remove("_scroll");
	}
	scrollPrev = window.scrollY;
}

setTimeout(()=>{headerScroll()},100)
	const menuBtns = document.querySelectorAll('.header__burger')
	menuBtns.forEach(menuBtn => {


		menuBtn?.addEventListener('click', (e) => {
			if (body.classList.contains('_open-menu')) {
				body.classList.remove('_open-menu');
			} else {
				body.classList.add('_open-menu');
			}
		})
	})

	const closeBtns = document.querySelectorAll('.menu__burger-close')
	closeBtns.forEach(closeBtn => {


		closeBtn?.addEventListener('click', (e) => {
			if (body.classList.contains('_open-menu')) {
				body.classList.remove('_open-menu');
			} else {
				body.classList.add('_open-menu');
			}
		})
	})

