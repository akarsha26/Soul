<?php
/**
 * Template Name: About Page
 */

get_header(); ?>

<main id="main" class="site-main">
    <!-- Hero Section -->
    <section class="hero-section about-hero">
        <div class="hero-content">
            <div class="hero-text">
                <h1>About SoulSpark</h1>
                <p>Discover the story behind our passion for creating exceptional jewelry</p>
                <div class="hero-breadcrumb">
                    <a href="<?php echo home_url(); ?>">Home</a>
                    <span>/</span>
                    <span>About Us</span>
                </div>
            </div>
        </div>
    </section>

    <!-- About Content -->
    <section class="about-content">
        <div class="container">
            <div class="about-grid">
                <div class="about-text">
                    <h2>Our Story</h2>
                    <p>SoulSpark was born from a deep passion for creating jewelry that tells stories, celebrates moments, and becomes a part of your life's journey. Founded with the vision of bringing together traditional craftsmanship and contemporary design, we create pieces that are not just beautiful, but meaningful.</p>
                    
                    <p>Every piece in our collection is carefully crafted by skilled artisans who bring decades of experience and passion to their work. We believe that jewelry should be more than just an accessory – it should be a reflection of your personality, a celebration of your achievements, and a companion through life's precious moments.</p>
                    
                    <div class="about-stats">
                        <div class="stat-item">
                            <h3>15+</h3>
                            <p>Years of Experience</p>
                        </div>
                        <div class="stat-item">
                            <h3>10,000+</h3>
                            <p>Happy Customers</p>
                        </div>
                        <div class="stat-item">
                            <h3>500+</h3>
                            <p>Unique Designs</p>
                        </div>
                    </div>
                </div>
                
                <div class="about-images">
                    <div class="about-image-grid">
                        <div class="about-image">
                            <img src="<?php echo get_template_directory_uri(); ?>/images/about/necklace.jpg" alt="Handcrafted Necklace">
                        </div>
                        <div class="about-image">
                            <img src="<?php echo get_template_directory_uri(); ?>/images/about/ring.jpg" alt="Artisan Ring">
                        </div>
                        <div class="about-image">
                            <img src="<?php echo get_template_directory_uri(); ?>/images/about/store.jpg" alt="Our Store">
                        </div>
                        <div class="about-image">
                            <img src="<?php echo get_template_directory_uri(); ?>/images/about/studs.jpg" alt="Elegant Studs">
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Why Choose Us -->
    <section class="why-choose-section">
        <div class="container">
            <div class="section-header">
                <h2>Why Choose SoulSpark?</h2>
                <p>What sets us apart in the world of fine jewelry</p>
            </div>
            
            <div class="why-choose-grid">
                <div class="why-choose-card">
                    <div class="card-icon">
                        <i class="fas fa-gem"></i>
                    </div>
                    <h3>Premium Materials</h3>
                    <p>We use only the finest materials including certified diamonds, precious metals, and genuine gemstones to ensure lasting beauty and value.</p>
                </div>
                
                <div class="why-choose-card">
                    <div class="card-icon">
                        <i class="fas fa-hammer"></i>
                    </div>
                    <h3>Expert Craftsmanship</h3>
                    <p>Our skilled artisans combine traditional techniques with modern innovation to create pieces that are both timeless and contemporary.</p>
                </div>
                
                <div class="why-choose-card">
                    <div class="card-icon">
                        <i class="fas fa-palette"></i>
                    </div>
                    <h3>Custom Design</h3>
                    <p>Create your dream piece with our bespoke jewelry service, where your vision becomes reality through our expert design team.</p>
                </div>
                
                <div class="why-choose-card">
                    <div class="card-icon">
                        <i class="fas fa-shield-alt"></i>
                    </div>
                    <h3>Lifetime Warranty</h3>
                    <p>We stand behind our craftsmanship with comprehensive warranties and lifetime support for all our jewelry pieces.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Our Journey Timeline -->
    <section class="timeline-section">
        <div class="container">
            <div class="section-header">
                <h2>Our Journey</h2>
                <p>Milestones that shaped our story</p>
            </div>
            
            <div class="timeline">
                <div class="timeline-item">
                    <div class="timeline-year">2008</div>
                    <div class="timeline-content">
                        <h3>Foundation</h3>
                        <p>SoulSpark was founded with a vision to create meaningful jewelry that celebrates life's precious moments.</p>
                    </div>
                </div>
                
                <div class="timeline-item">
                    <div class="timeline-year">2012</div>
                    <div class="timeline-content">
                        <h3>First Store</h3>
                        <p>Opened our first flagship store, bringing our vision to life in a beautiful retail space.</p>
                    </div>
                </div>
                
                <div class="timeline-item">
                    <div class="timeline-year">2015</div>
                    <div class="timeline-content">
                        <h3>Online Presence</h3>
                        <p>Launched our e-commerce platform, making our jewelry accessible to customers worldwide.</p>
                    </div>
                </div>
                
                <div class="timeline-item">
                    <div class="timeline-year">2020</div>
                    <div class="timeline-content">
                        <h3>Global Expansion</h3>
                        <p>Expanded to multiple cities and introduced our Gen-Z collection for the modern generation.</p>
                    </div>
                </div>
                
                <div class="timeline-item">
                    <div class="timeline-year">2024</div>
                    <div class="timeline-content">
                        <h3>Innovation</h3>
                        <p>Continuing to innovate with sustainable practices and cutting-edge design technology.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials -->
    <section class="testimonials-section">
        <div class="container">
            <div class="section-header">
                <h2>What Our Customers Say</h2>
                <p>Stories from our valued customers</p>
            </div>
            
            <div class="testimonials-grid">
                <div class="testimonial-card">
                    <div class="testimonial-content">
                        <p>"The engagement ring SoulSpark created for us is absolutely perfect. The craftsmanship is exceptional and the design exceeded our expectations."</p>
                    </div>
                    <div class="testimonial-author">
                        <h4>Sarah & Michael</h4>
                        <span>Engaged Couple</span>
                    </div>
                </div>
                
                <div class="testimonial-card">
                    <div class="testimonial-content">
                        <p>"I've been a customer for over 5 years and every piece I've purchased has been stunning. Their attention to detail is unmatched."</p>
                    </div>
                    <div class="testimonial-author">
                        <h4>Jennifer Martinez</h4>
                        <span>Loyal Customer</span>
                    </div>
                </div>
                
                <div class="testimonial-card">
                    <div class="testimonial-content">
                        <p>"The custom necklace they designed for my daughter's graduation was beautiful. They truly understand how to create meaningful pieces."</p>
                    </div>
                    <div class="testimonial-author">
                        <h4>Robert Chen</h4>
                        <span>Proud Parent</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
</main>

<?php get_footer(); ?>
