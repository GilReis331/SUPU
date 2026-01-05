$(document).ready(function(){
    $('#mobel-btn').on('click', function(){
        $('.mobel-menu').toggleClass('active');
        var $icon = $('#mobel-btn').find('i');
        var classes = $icon.attr('class') || '';
        if (classes.indexOf('fa-bars') !== -1) {
            $icon.removeClass('fa-bars').addClass('fa-xmark');
        } else if (classes.indexOf('fa-times') !== -1 || classes.indexOf('fa-xmark') !== -1) {
            $icon.removeClass('fa-times fa-xmark').addClass('fa-bars');
        } else {
            $icon.toggleClass('fa-xmark');
        }
    });

     const sections = $('section');
     const navItems = $('.nav-item');

     function updateActiveNav() {
         const header = $('header');
         const scrollPosition = $(window).scrollTop() - header.outerHeight();
         if(scrollPosition <= 0){
            header.css('box-shadow', 'none');
            }else{
            header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1)');
        }

        sections.each(function(index) {
            const section = $(this);
            const sectionTop = section.offset().top - header.outerHeight();
            const sectionBottom = sectionTop + section.outerHeight();
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navItems.removeClass('active');
                navItems.eq(index).addClass('active');
            }
        });
     }

     updateActiveNav(); // Chama no carregamento

        $(window).on('scroll resize', function(){
            updateActiveNav();
});

ScrollReveal().reveal('#cta', {
    duration: 1000,
    origin: 'left',
    distance: '20%',
    delay: 200

 });

 ScrollReveal().reveal('.dish', {
    duration: 1000,
    origin: 'left',
    distance: '20%',
    delay: 200

 });


 ScrollReveal().reveal('#testimonials_chef', {
    duration: 1000,
    origin: 'left',
    distance: '20%',
    delay: 200

 });

 ScrollReveal().reveal('.feedback', {
    duration: 1000,
    origin: 'right',
    distance: '20%',
    delay: 200

 });

});