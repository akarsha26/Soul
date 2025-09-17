// SoulSpark Theme JavaScript
jQuery(document).ready(function($) {
    
    // Mobile Menu Toggle
    $('.hamburger').on('click', function() {
        $(this).toggleClass('active');
        $('.nav-menu').toggleClass('active');
    });
    
    // Close mobile menu when clicking on a link
    $('.nav-link').on('click', function() {
        $('.hamburger').removeClass('active');
        $('.nav-menu').removeClass('active');
    });
    
    // User Dropdown Toggle
    $('.user-btn').on('click', function(e) {
        e.stopPropagation();
        $('.nav-user .dropdown-menu').toggleClass('active');
    });
    
    // Jewellery Dropdown Toggle
    $('.jewellery-dropdown').on('mouseenter', function() {
        $('.jewellery-menu').addClass('active');
    });
    
    $('.jewellery-dropdown').on('mouseleave', function() {
        $('.jewellery-menu').removeClass('active');
    });
    
    // Gen-Z Dropdown Toggle
    $('.genz-dropdown').on('mouseenter', function() {
        $('.genz-menu').addClass('active');
    });
    
    $('.genz-dropdown').on('mouseleave', function() {
        $('.genz-menu').removeClass('active');
    });
    
    // Close dropdown when clicking outside
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.user-btn, .nav-user .dropdown-menu').length) {
            $('.nav-user .dropdown-menu').removeClass('active');
        }
    });
    
    // Smooth scrolling for navigation links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });
    
    // Navbar scroll effect
    let lastScrollTop = 0;
    $(window).on('scroll', function() {
        const scrollTop = $(this).scrollTop();
        
        if (scrollTop > 100) {
            $('.navbar').css({
                'background': 'rgba(255, 255, 255, 0.95)',
                'backdrop-filter': 'blur(10px)'
            });
        } else {
            $('.navbar').css({
                'background': 'var(--pure-white)',
                'backdrop-filter': 'none'
            });
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Active navigation link highlighting
    const sections = $('section[id]');
    const navLinks = $('.nav-link');
    
    function highlightNavLink() {
        let current = '';
        sections.each(function() {
            const sectionTop = $(this).offset().top;
            const sectionHeight = $(this).outerHeight();
            if ($(window).scrollTop() >= (sectionTop - 200)) {
                current = $(this).attr('id');
            }
        });
        
        navLinks.removeClass('active');
        navLinks.filter('[href="#' + current + '"]').addClass('active');
    }
    
    $(window).on('scroll', highlightNavLink);
    
    // CTA Button Animation
    $('.cta-button').on('click', function() {
        // Add click animation
        $(this).css('transform', 'scale(0.95)');
        setTimeout(() => {
            $(this).css('transform', 'scale(1)');
        }, 150);
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                $(entry.target).css({
                    'opacity': '1',
                    'transform': 'translateY(0)'
                });
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    $('.highlight-card, .why-choose-card, .milestone-card, .testimonial-card, .category-card, .genz-category-card, .promise-card').each(function() {
        $(this).css({
            'opacity': '0',
            'transform': 'translateY(30px)',
            'transition': 'opacity 0.6s ease, transform 0.6s ease'
        });
        observer.observe(this);
    });
    
    // Product card interactions
    $('.product-card, .jewelry-card, .ring-card').on('click', function(e) {
        if (!$(e.target).closest('.view-details-btn, .add-to-wishlist-btn, .add-to-cart-btn').length) {
            $(this).css('transform', 'translateY(-8px) scale(1.02)');
            setTimeout(() => {
                $(this).css('transform', 'translateY(-8px) scale(1)');
            }, 200);
        }
    });
    
    // View Details button functionality
    $('.view-details-btn').on('click', function(e) {
        e.stopPropagation();
        
        const productId = $(this).data('product-id');
        const productName = $(this).closest('.product-card, .jewelry-card, .ring-card').find('h3').text();
        
        // Show product details (you can customize this)
        alert(`Product: ${productName}\n\nThis would typically open a detailed product page or modal.`);
    });
    
    // Add to wishlist functionality
    $('.add-to-wishlist-btn').on('click', function(e) {
        e.stopPropagation();
        
        const productId = $(this).data('product-id');
        
        if (productId) {
            $.ajax({
                url: soulspark_ajax.ajax_url,
                type: 'POST',
                data: {
                    action: 'add_to_wishlist',
                    product_id: productId,
                    nonce: soulspark_ajax.nonce
                },
                success: function(response) {
                    if (response.success) {
                        alert('Added to wishlist successfully!');
                    } else {
                        alert('Error: ' + response.data);
                    }
                },
                error: function() {
                    alert('Error adding to wishlist. Please try again.');
                }
            });
        } else {
            alert('Please sign in to add items to your wishlist.');
        }
    });
    
    // Category filtering for jewelry page
    $('.category-tab').on('click', function() {
        const category = $(this).data('category');
        
        $('.category-tab').removeClass('active');
        $(this).addClass('active');
        
        if (category === 'all') {
            $('.category-section').show();
        } else {
            $('.category-section').hide();
            $('#' + category).show();
        }
    });
    
    // Ring filtering
    $('#material-filter, #price-filter, #sort-filter').on('change', function() {
        filterRings();
    });
    
    function filterRings() {
        const material = $('#material-filter').val();
        const priceRange = $('#price-filter').val();
        const sortBy = $('#sort-filter').val();
        
        let rings = $('.ring-card').toArray();
        
        // Filter by material
        if (material !== 'all') {
            rings = rings.filter(ring => {
                const ringMaterial = $(ring).data('material');
                return ringMaterial && ringMaterial.includes(material);
            });
        }
        
        // Filter by price
        if (priceRange !== 'all') {
            rings = rings.filter(ring => {
                const price = parseInt($(ring).data('price'));
                switch (priceRange) {
                    case '0-2000':
                        return price < 2000;
                    case '2000-5000':
                        return price >= 2000 && price <= 5000;
                    case '5000-10000':
                        return price > 5000 && price <= 10000;
                    case '10000+':
                        return price > 10000;
                    default:
                        return true;
                }
            });
        }
        
        // Sort rings
        rings.sort((a, b) => {
            switch (sortBy) {
                case 'price-low':
                    return parseInt($(a).data('price')) - parseInt($(b).data('price'));
                case 'price-high':
                    return parseInt($(b).data('price')) - parseInt($(a).data('price'));
                case 'name':
                    return $(a).find('h3').text().localeCompare($(b).find('h3').text());
                default:
                    return 0;
            }
        });
        
        // Hide all rings first
        $('.ring-card').hide();
        
        // Show filtered rings
        rings.forEach(ring => {
            $(ring).show();
        });
    }
    
    // Add ripple effect to buttons
    function createRipple(event) {
        const button = event.currentTarget;
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;
        
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
        circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
        circle.classList.add('ripple');
        
        const ripple = button.getElementsByClassName('ripple')[0];
        if (ripple) {
            ripple.remove();
        }
        
        button.appendChild(circle);
    }
    
    // Add ripple effect to CTA buttons
    $('.cta-button').on('click', createRipple);
    
    // Add CSS for ripple effect
    $('<style>')
        .prop('type', 'text/css')
        .html(`
            .cta-button {
                position: relative;
                overflow: hidden;
            }
            
            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                transform: scale(0);
                animation: ripple-animation 0.6s linear;
                pointer-events: none;
            }
            
            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `)
        .appendTo('head');
    
    // Add loading animation
    $(window).on('load', function() {
        $('body').css({
            'opacity': '0',
            'transition': 'opacity 0.5s ease'
        });
        
        setTimeout(() => {
            $('body').css('opacity', '1');
        }, 100);
    });
    
    // Add hover effects to social links
    $('.social-link').on('mouseenter', function() {
        $(this).css('transform', 'translateY(-3px) scale(1.1)');
    });
    
    $('.social-link').on('mouseleave', function() {
        $(this).css('transform', 'translateY(0) scale(1)');
    });
    
    // Add click effects to cards
    $('.highlight-card, .why-choose-card, .milestone-card, .testimonial-card, .category-card, .genz-category-card, .promise-card').on('click', function() {
        $(this).css('transform', 'translateY(-10px) scale(1.02)');
        setTimeout(() => {
            $(this).css('transform', 'translateY(-10px) scale(1)');
        }, 200);
    });
    
    // Keyboard navigation support
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape') {
            $('.dropdown-menu').removeClass('active');
            $('.nav-menu').removeClass('active');
            $('.hamburger').removeClass('active');
        }
    });
    
    // Add focus styles for accessibility
    $('a, button').on('focus', function() {
        $(this).css({
            'outline': '2px solid var(--primary-purple)',
            'outline-offset': '2px'
        });
    });
    
    $('a, button').on('blur', function() {
        $(this).css('outline', 'none');
    });
    
    console.log('SoulSpark WordPress theme loaded successfully! ✨');
});
