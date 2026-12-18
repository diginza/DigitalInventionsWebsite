"use strict";

$(document).ready(function () {
    /* Keep the chosen interest highlighted while its destination loads. */
    $('.discovery-interest-option').on('click', function (event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || (event.which && event.which !== 1)) return;
        if (this.target && this.target !== '_self') return;
        $(this).addClass('is-opening').attr('aria-busy', 'true');
        $(this).children('i:last-child').removeClass('fa-circle-chevron-right').addClass('fa-hourglass-half');
    });
    /* Restore the selector when returning with the browser Back button. */
    $(window).on('pageshow', function () {
        $('.discovery-interest-option.is-opening').removeClass('is-opening').removeAttr('aria-busy')
            .children('i:last-child').removeClass('fa-hourglass-half').addClass('fa-circle-chevron-right');
    });
	/* Video Lightbox */
	if (!!$.prototype.simpleLightboxVideo) {
		$('.video').simpleLightboxVideo();
	}

	/*ScrollUp*/
	if (!!$.prototype.scrollUp) {
		$.scrollUp();
	}

	/*Responsive Navigation*/
    $("#nav-mobile").html($("#nav-main").html());
    $("#nav-trigger span").on("click", function () {
        var open = !$(this).hasClass('open');
        $(this).toggleClass('open', open);
        $("#nav-mobile ul").toggleClass('expanded', open).stop(true, true)[open ? 'slideDown' : 'slideUp'](250);
    });

    /* One owner for section scrolling, header overlap and both menus' active state. */
    var header = document.getElementById('header');
    var content = document.getElementById('content');
    var sections = Array.prototype.slice.call(document.querySelectorAll('.scrollto[id]'));
    var navigationLinks = $('#header nav a[href^="#"]');
    var anchorFrame;

    function sectionTop(section) {
        return section.getBoundingClientRect().top + window.pageYOffset;
    }

    function headerOverlap(destination) {
        // The header is absolute over Home and fixed as the content approaches.
        return destination >= sectionTop(content) - header.offsetHeight ? header.offsetHeight : 0;
    }

    function updateNavigation() {
        var scrollTop = window.pageYOffset;
        var overlap = headerOverlap(scrollTop);
        $(header).toggleClass('nav-solid', overlap > 0);
        var active = sections[0];
        sections.forEach(function (section) {
            if (sectionTop(section) <= scrollTop + overlap + 2) active = section;
        });
        if (scrollTop > 0 && scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 2) active = sections[sections.length - 1];
        navigationLinks.removeClass('active').removeAttr('aria-current');
        navigationLinks.filter('[href="#' + active.id + '"]').addClass('active').attr('aria-current', 'location');
    }

    function navigateToSection(section, animate, focus) {
        var top = section.id === 'banner' ? 0 : sectionTop(section);
        var destination = Math.max(0, top - headerOverlap(top));
        $('html, body').stop(true);
        var finish = function () {
            if (focus) {
                section.setAttribute('tabindex', '-1');
                section.focus({ preventScroll: true });
            }
            updateNavigation();
        };
        if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            $('html, body').animate({ scrollTop: destination }, 500).promise().done(finish);
        } else {
            window.scrollTo(0, destination);
            finish();
        }
    }

    $('#header nav a[href^="#"], #banner-content a.button[href="#about"]').on('click', function (event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || (event.which && event.which !== 1)) return;
        var hash = this.getAttribute('href');
        var section = document.getElementById(hash.substring(1));
        if (!section) return;
        event.preventDefault();
        $('#nav-mobile ul').removeClass('expanded').stop(true, true).hide();
        $('#nav-trigger span').removeClass('open');
        if (window.location.hash !== hash) window.history.pushState(null, '', hash);
        navigateToSection(section, true, true);
    });

    function restoreAnchor() {
        window.cancelAnimationFrame(anchorFrame);
        anchorFrame = window.requestAnimationFrame(function () {
            var section = document.getElementById(window.location.hash.substring(1));
            if (section && sections.indexOf(section) !== -1) navigateToSection(section, false, false);
            else updateNavigation();
        });
    }
    $(window).on('scroll resize', updateNavigation);
    $(window).on('load pageshow hashchange popstate', restoreAnchor);
    updateNavigation();
    restoreAnchor();

});


/* Preloader and animations */
$(window).load(function () { // makes sure the whole site is loaded
	$('#status').fadeOut(); // will first fade out the loading animation
	$('#preloader').delay(350).fadeOut('slow'); // will fade out the white DIV that covers the website.
	$('body').delay(350).css({'overflow-y': 'visible'});

	/* WOW Elements */
	if (typeof WOW == 'function') {
		new WOW().init();
	}

	/* Parallax Effects */
	if (!!$.prototype.enllax) {
		$(window).enllax();
	}

});
