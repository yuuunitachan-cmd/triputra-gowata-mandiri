// ===== TRITAMA main script =====
        // jQuery Document Ready
        $(document).ready(function() {
            console.log('TRITAMA Website Loaded with jQuery 🚀');
            
            // Smooth Scroll dengan jQuery
            $('a[href^="#"]').on('click', function(e) {
                e.preventDefault();
                var target = $(this.getAttribute('href'));
                if(target.length) {
                    $('html, body').animate({
                        scrollTop: target.offset().top - 80
                    }, 800);
                }
            });
            
            // Mobile Menu dengan jQuery
            $('.mobile-menu-btn').on('click', function() {
                $('#mobileMenu').slideToggle(300);
                $(this).attr('aria-expanded', $(this).attr('aria-expanded') === 'false' ? 'true' : 'false');
            });
            
            // Form Submission dengan jQuery
            $('#contactForm').on('submit', function(e) {
                e.preventDefault();
                var form = $(this);
                var submitBtn = form.find('.submit-btn');
                var originalText = submitBtn.html();
                
                // Validation
                if (!validateForm(form)) return;
                
                // Loading state
                submitBtn.html('<i class="fas fa-spinner fa-spin"></i> Mengirim...');
                submitBtn.prop('disabled', true);
                
                // Simulate API call
                setTimeout(function() {
                    // Success message
                    showNotification('success', 'Pesan terkirim! Kami akan menghubungi Anda dalam 24 jam.');
                    
                    // Reset form dengan animasi
                    form.slideUp(300, function() {
                        $(this).trigger('reset').slideDown(300);
                    });
                    
                    // Success state
                    submitBtn.html('<i class="fas fa-check"></i> Terkirim!');
                    setTimeout(function() {
                        submitBtn.html(originalText);
                        submitBtn.prop('disabled', false);
                    }, 2000);
                    
                }, 2000);
            });
            
            // Back to Top dengan jQuery
            $('#backToTop').on('click', function() {
                $('html, body').animate({ scrollTop: 0 }, 800);
            });
            
            // Card hover effects dengan jQuery
            $('.card-hover').hover(
                function() {
                    $(this).addClass('animate-pulse-glow');
                },
                function() {
                    $(this).removeClass('animate-pulse-glow');
                }
            );
            
            // Magnetic button effect dengan jQuery
            $('.magnetic-btn').on('mousemove', function(e) {
                var rect = this.getBoundingClientRect();
                var x = e.clientX - rect.left;
                var y = e.clientY - rect.top;
                
                var centerX = rect.width / 2;
                var centerY = rect.height / 2;
                
                var angleX = (y - centerY) / 10;
                var angleY = (centerX - x) / 10;
                
                $(this).css('transform', 
                    'perspective(1000px) rotateX(' + angleX + 'deg) rotateY(' + angleY + 'deg) scale3d(1.05, 1.05, 1.05)'
                );
            });
            
            $('.magnetic-btn').on('mouseleave', function() {
                $(this).css('transform', 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)');
            });
            
            // Initialize animations
            setTimeout(function() {
                $('.animate-fade-in').each(function(index) {
                    $(this).css('animation-delay', (index * 0.2) + 's');
                });
            }, 500);
        });

        // Gallery functionality dengan jQuery
        const projects = [
            {
                category: "Penerangan Jalan",
                title: "Relokasi Lampu Jalan PJU Belopa dan Belopa Utara",
                description: "Proyek strategis pemasangan dan relokasi sistem penerangan jalan umum menggunakan teknologi LED modern yang hemat energi dan ramah lingkungan. Pekerjaan meliputi instalasi tiang, pemasangan luminaire, dan sistem kontrol otomatis.",
                stats: ["150+", "5km", "LED"],
                image: "images/PJU.jpg"
            },
            {
                category: "Telekomunikasi", 
                title: "Pekerjaan IKR WiFi",
                description: "Instalasi infrastruktur jaringan telekomunikasi dan sistem WiFi untuk area komersial dan residensial dengan teknologi fiber optic terbaru untuk kecepatan dan stabilitas maksimal.",
                stats: ["25+", "Fiber", "WiFi6"],
                image: "images/IKR.jpg"
            },
            {
                category: "Distribusi",
                title: "Instalasi Jaringan Distribusi", 
                description: "Pembangunan jaringan listrik distribusi tegangan menengah dan rendah sesuai standar PLN dengan material berkualitas tinggi dan sistem proteksi yang komprehensif.",
                stats: ["10km", "TM/TR", "PLN"],
                image: "images/distribusi.jpg"
            }
        ];

        let currentProjectIndex = 0;

        function showProject(index) {
            currentProjectIndex = index;
            const project = projects[index];
            
            // Smooth transition dengan jQuery
            $('.project-display').fadeOut(300, function() {
                $('#currentCategory').text(project.category);
                $('#currentTitle').text(project.title);
                $('#currentDescription').text(project.description);
                $('#currentIndex').text(index + 1);
                
                // UPDATE GAMBAR DINAMIS
                $('.project-display img').attr('src', project.image);
                $('.project-display img').attr('alt', project.title);
                
                // Animate stats
                $('.stat-number').each(function(i) {
                    var $this = $(this);
                    $this.prop('Counter', 0).animate({
                        Counter: project.stats[i]
                    }, {
                        duration: 1500,
                        easing: 'swing',
                        step: function(now) {
                            $this.text(Math.ceil(now));
                        }
                    });
                });
                
                $('.project-display').fadeIn(300);
            });
        }

        function nextProject() {
            currentProjectIndex = (currentProjectIndex + 1) % projects.length;
            showProject(currentProjectIndex);
        }

        function previousProject() {
            currentProjectIndex = (currentProjectIndex - 1 + projects.length) % projects.length;
            showProject(currentProjectIndex);
        }

        // Mobile menu function (tetap ada untuk compatibility)
        function toggleMobileMenu() {
            $('#mobileMenu').slideToggle(300);
        }

        // Scroll to top function
        function scrollToTop() {
            $('html, body').animate({ scrollTop: 0 }, 800);
        }

        // Form validation
        function validateForm(form) {
            var email = form.find('input[type="email"]');
            var phone = form.find('input[type="tel"]');
            
            // Email validation
            if (!email.val().includes('@')) {
                showNotification('error', 'Format email tidak valid');
                email.focus();
                return false;
            }
            
            // Phone validation
            if (phone.val().length < 10) {
                showNotification('error', 'Nomor telepon terlalu pendek');
                phone.focus();
                return false;
            }
            
            return true;
        }

        // Notification system
        function showNotification(type, message) {
            var notification = $('#notification');
            notification.removeClass('success error info hidden')
                       .addClass(type + ' show')
                       .html('<i class="fas fa-' + getNotificationIcon(type) + ' mr-2"></i>' + message);
            
            setTimeout(function() {
                notification.removeClass('show').addClass('hidden');
            }, 5000);
        }

        function getNotificationIcon(type) {
            switch(type) {
                case 'success': return 'check-circle';
                case 'error': return 'exclamation-circle';
                case 'info': return 'info-circle';
                default: return 'bell';
            }
        }

        // Scroll effects dengan hybrid approach
        window.addEventListener('scroll', function() {
            const backToTop = $('#backToTop');
            const navbar = $('#navbar');
            
            if (window.scrollY > 300) {
                backToTop.removeClass('opacity-0 pointer-events-none').addClass('opacity-100');
                navbar.addClass('shadow-xl bg-white/95');
            } else {
                backToTop.addClass('opacity-0 pointer-events-none').removeClass('opacity-100');
                navbar.removeClass('shadow-xl');
            }
            
            // Update loading bar
            const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollProgress = (window.scrollY / scrollableHeight) * 100;
            $('#loadingBar').css('width', scrollProgress + '%');
        });

        // Initialize gallery on load
        $(window).on('load', function() {
            showProject(0);
            $('#totalProjects').text(projects.length);
        });

        // Fungsi kirim ke WhatsApp
function sendToWhatsApp(event) {
    event.preventDefault();
    
    // Ambil data dari form
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;
    
    // Format pesan yang professional
    const text = `🔌 *KONSULTASI TRITAMA* 🔌

📋 *DATA CLIENT:*
• Nama: ${name}
• Telepon: ${phone}
• Email: ${email}

💡 *JENIS LAYANAN:*
${service}

📝 *DETAIL PROYEK:*
${message}

⏰ *TIMESTAMP:*
${new Date().toLocaleString('id-ID')}

_*Pesan otomatis dari website TRITAMA*_`;
    
    // Encode text untuk URL
    const encodedText = encodeURIComponent(text);
    
    // Redirect ke WhatsApp
    const whatsappUrl = `https://wa.me/6285341306123?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
    
    // Tampilkan notifikasi sukses
    showNotification('success', 'Buka WhatsApp untuk mengirim pesan konsultasi!');
    
    // Reset form
    event.target.reset();
}

// Fungsi notifikasi (pastikan sudah ada di kode)
function showNotification(type, message) {
    var notification = $('#notification');
    notification.removeClass('success error info hidden')
               .addClass(type + ' show')
               .html('<i class="fas fa-' + getNotificationIcon(type) + ' mr-2"></i>' + message);
    
    setTimeout(function() {
        notification.removeClass('show').addClass('hidden');
    }, 5000);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'info': return 'info-circle';
        default: return 'bell';
    }
}

// ===== Mobile menu & smooth scroll (projects/certifications) =====
        function toggleMobileMenu() {
            $('#mobileMenu').slideToggle(300);
        }

        $(document).ready(function() {
            $('a[href^="#"]').on('click', function(e) {
                e.preventDefault();
                var target = $(this.getAttribute('href'));
                if(target.length) {
                    $('html, body').animate({
                        scrollTop: target.offset().top - 80
                    }, 800);
                }
            });
        });

// ===== Slider foto kartu proyek =====
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.proj-slider').forEach(function (sl) {
        var track = sl.querySelector('.proj-track');
        var n = sl.querySelectorAll('.proj-slide').length;
        if (!track || n < 2) return;
        var i = 0, timer = null;
        var dots = document.createElement('div'); dots.className = 'proj-dots';
        function go(k) {
            i = (k + n) % n;
            track.style.transform = 'translateX(-' + (i * 100) + '%)';
            dots.querySelectorAll('.proj-dot').forEach(function (d, x) { d.classList.toggle('active', x === i); });
        }
        for (var x = 0; x < n; x++) {
            (function (x) {
                var d = document.createElement('button'); d.className = 'proj-dot'; d.type = 'button';
                d.setAttribute('aria-label', 'Foto ' + (x + 1));
                d.addEventListener('click', function () { go(x); restart(); });
                dots.appendChild(d);
            })(x);
        }
        function btn(cls, icon, dir) {
            var b = document.createElement('button'); b.type = 'button'; b.className = 'proj-nav ' + cls;
            b.innerHTML = '<i class="fas ' + icon + '"></i>'; b.setAttribute('aria-label', dir > 0 ? 'Foto berikutnya' : 'Foto sebelumnya');
            b.addEventListener('click', function () { go(i + dir); restart(); });
            sl.appendChild(b);
        }
        btn('proj-prev', 'fa-chevron-left', -1); btn('proj-next', 'fa-chevron-right', 1);
        sl.appendChild(dots);
        function start() { timer = setInterval(function () { go(i + 1); }, 3500); }
        function restart() { clearInterval(timer); start(); }
        sl.addEventListener('mouseenter', function () { clearInterval(timer); });
        sl.addEventListener('mouseleave', start);
        go(0); start();
    });
});

// ===== Slider foto kartu proyek =====
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.proj-slider').forEach(function (sl) {
        var track = sl.querySelector('.proj-track');
        var n = sl.querySelectorAll('.proj-slide').length;
        if (!track || n < 2) return;
        var i = 0, timer = null;
        var dots = document.createElement('div'); dots.className = 'proj-dots';
        function go(k) {
            i = (k + n) % n;
            track.style.transform = 'translateX(-' + (i * 100) + '%)';
            dots.querySelectorAll('.proj-dot').forEach(function (d, x) { d.classList.toggle('active', x === i); });
        }
        for (var x = 0; x < n; x++) {
            (function (x) {
                var d = document.createElement('button'); d.className = 'proj-dot'; d.type = 'button';
                d.setAttribute('aria-label', 'Foto ' + (x + 1));
                d.addEventListener('click', function () { go(x); restart(); });
                dots.appendChild(d);
            })(x);
        }
        function btn(cls, icon, dir) {
            var b = document.createElement('button'); b.type = 'button'; b.className = 'proj-nav ' + cls;
            b.innerHTML = '<i class="fas ' + icon + '"></i>';
            b.setAttribute('aria-label', dir > 0 ? 'Foto berikutnya' : 'Foto sebelumnya');
            b.addEventListener('click', function () { go(i + dir); restart(); });
            sl.appendChild(b);
        }
        btn('proj-prev', 'fa-chevron-left', -1); btn('proj-next', 'fa-chevron-right', 1);
        sl.appendChild(dots);
        function start() { clearInterval(timer); timer = setInterval(function () { go(i + 1); }, 3500); }
        function restart() { start(); }
        sl.addEventListener('mouseenter', function () { clearInterval(timer); });
        sl.addEventListener('mouseleave', start);
        go(0); start();
    });
});
