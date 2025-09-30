
// Highlight menu aktif
document.addEventListener('DOMContentLoaded', function() {
	const links = document.querySelectorAll('nav a');
	links.forEach(link => {
		if (link.href === window.location.href) {
			link.classList.add('active');
		} else {
			link.classList.remove('active');
		}
	});

	// Form contact
	const form = document.querySelector('.contact-form');
	if (form) {
		form.addEventListener('submit', function(e) {
			e.preventDefault();
			alert('Terima kasih telah menghubungi!');
			form.reset();
		});
	}
});
