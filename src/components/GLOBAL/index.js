document.querySelectorAll('.hover-link').forEach((link)=>{

	if( !link.querySelector("span")){
		link.innerHTML=`<span>${link.innerHTML}</span>`;
	}
	const text = link.querySelector('span')
	const wrapper = document.createElement('span');
	wrapper.classList.add('hover-link__wrapper')
	text.parentNode.insertBefore(wrapper, text);
	wrapper.appendChild(text);
	wrapper.appendChild(text);
	wrapper.innerHTML+= wrapper.innerHTML;
})