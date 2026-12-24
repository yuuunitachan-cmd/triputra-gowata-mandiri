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
            },
            {
                category: "Pasang Baru Listrik",
                title: "Pekerjaan Instalasi Listrik Rumah",
                description: "Penyambungan dan instalasi listrik rumah tangga di beberapa kecamatan Luwu Timur dalam program bantuan pasang baru listrik 900 VA Tahun 2026.",
                stats: ["900VA", "Lutim", "2026"],
                image: "images/lutim-02.jpeg"
            },
            {
                category: "Pekerjaan PLN",
                title: "Proses Pekerjaan PLN",
                description: "Rangkaian proses pemeliharaan jaringan PLN, mulai dari pemasangan trafo, gardu dan panel, jaringan distribusi, pemangkasan pohon, hingga penanganan material kabel.",
                stats: ["Trafo", "Gardu", "2026"],
                image: "images/gardu-urip-01.jpeg"
            },
            {
                category: "Pemancangan Tiang",
                title: "Pemancangan Tiang Listrik",
                description: "Pekerjaan pemancangan tiang listrik di Kabupaten Maros dan Pangkep, mulai dari penggalian lubang pancang hingga pendirian tiang beton.",
                stats: ["Maros", "Pangkep", "2026"],
                image: "images/pemancangan-02.jpeg"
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
    const waWindow = window.open(whatsappUrl, '_blank');
    
    if (!waWindow || waWindow.closed || typeof waWindow.closed === 'undefined') {
        // Popup diblokir browser: kasih link manual supaya pesan tidak hilang
        showNotification('error', 'Popup diblokir. <a href="' + whatsappUrl + '" target="_blank" class="underline font-semibold">Klik di sini untuk buka WhatsApp</a>.');
        return;
    }
    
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

// ===== Highlight menu aktif sesuai section yang terlihat (hanya berjalan di index.html) =====
document.addEventListener('DOMContentLoaded', function () {
    var sectionIds = ['beranda', 'tentang', 'layanan', 'struktur', 'kontak'];
    var sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (sections.length === 0) return; // bukan index.html

    function setActive(id) {
        document.querySelectorAll('a.nav-link[href="#' + id + '"], #mobileMenu a[href="#' + id + '"]').forEach(function (el) {
            el.classList.add('active-section');
        });
    }
    function clearActive() {
        document.querySelectorAll('.nav-link.active-section, #mobileMenu a.active-section').forEach(function (el) {
            el.classList.remove('active-section');
        });
    }

    var current = null;
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                current = entry.target.id;
            }
        });
        if (current) { clearActive(); setActive(current); }
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (s) { observer.observe(s); });
});

// ===== Lightbox "Lihat Detail" foto proyek =====
document.addEventListener('DOMContentLoaded', function () {
    var sliders = document.querySelectorAll('.proj-slider');
    if (sliders.length === 0) return;

    var modal = document.createElement('div');
    modal.className = 'lightbox-overlay';
    modal.innerHTML =
        '<button type="button" class="lightbox-close" aria-label="Tutup"><i class="fas fa-times"></i></button>' +
        '<button type="button" class="lightbox-arrow lightbox-prev" aria-label="Foto sebelumnya"><i class="fas fa-chevron-left"></i></button>' +
        '<div class="lightbox-body">' +
            '<img class="lightbox-img" src="" alt="">' +
            '<div class="lightbox-caption">' +
                '<span class="lightbox-badge"></span>' +
                '<h3 class="lightbox-title"></h3>' +
                '<p class="lightbox-desc"></p>' +
                '<span class="lightbox-count"></span>' +
            '</div>' +
        '</div>' +
        '<button type="button" class="lightbox-arrow lightbox-next" aria-label="Foto berikutnya"><i class="fas fa-chevron-right"></i></button>';
    document.body.appendChild(modal);

    var imgEl = modal.querySelector('.lightbox-img');
    var badgeEl = modal.querySelector('.lightbox-badge');
    var titleEl = modal.querySelector('.lightbox-title');
    var descEl = modal.querySelector('.lightbox-desc');
    var countEl = modal.querySelector('.lightbox-count');

    var current = { imgs: [], idx: 0 };

    function render() {
        var item = current.imgs[current.idx];
        imgEl.src = item.src;
        imgEl.alt = item.alt;
        descEl.textContent = item.alt;
        countEl.textContent = current.imgs.length > 1 ? (current.idx + 1) + ' / ' + current.imgs.length : '';
    }
    function openModal(imgs, idx, badge, title) {
        current.imgs = imgs; current.idx = idx || 0;
        badgeEl.textContent = badge || '';
        titleEl.textContent = title || '';
        render();
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }
    function go(dir) {
        if (current.imgs.length < 2) return;
        current.idx = (current.idx + dir + current.imgs.length) % current.imgs.length;
        render();
    }

    modal.querySelector('.lightbox-close').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    modal.querySelector('.lightbox-prev').addEventListener('click', function (e) { e.stopPropagation(); go(-1); });
    modal.querySelector('.lightbox-next').addEventListener('click', function (e) { e.stopPropagation(); go(1); });
    document.addEventListener('keydown', function (e) {
        if (!modal.classList.contains('open')) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
    });

    sliders.forEach(function (sl) {
        var card = sl.closest('.proj-card');
        var badgeDiv = card ? card.querySelector('div.inline-flex') : null;
        var badgeText = badgeDiv ? badgeDiv.textContent.trim() : '';
        var titleNode = card ? card.querySelector('h2') : null;
        var titleText = titleNode ? titleNode.textContent.trim() : '';

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'proj-detail-btn';
        btn.innerHTML = '<i class="fas fa-expand"></i> Lihat Detail';
        sl.appendChild(btn);

        function openFromHere() {
            var imgs = Array.prototype.map.call(sl.querySelectorAll('.proj-slide img'), function (im) {
                return { src: im.getAttribute('src'), alt: im.getAttribute('alt') || '' };
            });
            var track = sl.querySelector('.proj-track');
            var startIdx = 0;
            if (track && track.style.transform) {
                var m = track.style.transform.match(/-([0-9.]+)%/);
                if (m) startIdx = Math.round(parseFloat(m[1]) / 100) % imgs.length;
            }
            openModal(imgs, startIdx, badgeText, titleText);
        }
        btn.addEventListener('click', function (e) { e.stopPropagation(); openFromHere(); });
        sl.addEventListener('click', function (e) {
            if (e.target.closest('.proj-nav') || e.target.closest('.proj-dot') || e.target.closest('.proj-detail-btn')) return;
            openFromHere();
        });
    });
});
