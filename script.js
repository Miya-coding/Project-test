// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    // Skip login button
    if (anchor.classList.contains('btn-login')) {
        return;
    }
    
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Shop category filtering
const categoryButtons = document.querySelectorAll('.category-btn');
const productCards = document.querySelectorAll('.product-card');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const category = button.getAttribute('data-category');
        
        productCards.forEach(card => {
            if (category === 'all' || card.getAttribute('data-category') === category) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Support buttons for people
document.querySelectorAll('.person-card .btn-small').forEach(button => {
    button.addEventListener('click', function() {
        const personName = this.closest('.person-card').querySelector('h3').textContent;
        showNotification(`ส่งกำลังใจให้ ${personName} แล้ว! ขอบคุณสำหรับการสนับสนุน`, 'success');
        
        // Add visual feedback
        this.style.background = '#38a169';
        this.textContent = 'ส่งแล้ว ✓';
        this.disabled = true;
        
        setTimeout(() => {
            this.style.background = '';
            this.textContent = 'ส่งกำลังใจ';
            this.disabled = false;
        }, 3000);
    });
});

// Product actions
document.querySelectorAll('.product-actions .btn-primary').forEach(button => {
    button.addEventListener('click', function() {
        const productName = this.closest('.product-card').querySelector('h3').textContent;
        showNotification(`เพิ่ม ${productName} ลงในตะกร้าแล้ว!`, 'success');
    });
});

document.querySelectorAll('.product-actions .btn-secondary').forEach(button => {
    button.addEventListener('click', function() {
        const productName = this.closest('.product-card').querySelector('h3').textContent;
        showNotification(`เพิ่ม ${productName} ลงในตะกร้าแล้ว!`, 'success');
    });
});

// Involved section buttons
document.querySelectorAll('.involved-card .btn-primary').forEach(button => {
    button.addEventListener('click', function() {
        const action = this.closest('.involved-card').querySelector('h3').textContent;
        showNotification(`ขอบคุณที่สนใจ ${action}! เราจะติดต่อกลับไปเร็วๆ นี้`, 'info');
    });
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('กรุณากรอกข้อมูลให้ครบถ้วน', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('กรุณากรอกอีเมลให้ถูกต้อง', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('กำลังส่งข้อความ...', 'info');
        
        setTimeout(() => {
            showNotification('ส่งข้อความเรียบร้อยแล้ว! เราจะติดต่อกลับไปเร็วๆ นี้', 'success');
            this.reset();
        }, 2000);
    });
}

// Newsletter form handling
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]').value;
        
        if (!email || !isValidEmail(email)) {
            showNotification('กรุณากรอกอีเมลให้ถูกต้อง', 'error');
            return;
        }
        
        showNotification('กำลังสมัครรับข่าวสาร...', 'info');
        
        setTimeout(() => {
            showNotification('สมัครรับข่าวสารเรียบร้อยแล้ว!', 'success');
            this.reset();
        }, 1500);
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#38a169' : type === 'error' ? '#e53e3e' : '#3182ce'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 350px;
        font-family: 'Sarabun', sans-serif;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.person-card, .product-card, .article-card, .involved-card, .news-card, .contact-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Preloader
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add hover effects to cards
document.querySelectorAll('.person-card, .product-card, .article-card, .involved-card, .news-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 80);
        }, 500);
    }
});

// Add scroll progress indicator
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, #e53e3e, #f56565);
    z-index: 10001;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / scrollHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
});

// Add social sharing functionality
function shareOnSocial(platform, url, text) {
    let shareUrl = '';
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
        case 'line':
            shareUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
}

// Add share buttons to product cards
document.querySelectorAll('.product-card').forEach(card => {
    const shareButton = document.createElement('button');
    shareButton.className = 'btn btn-small';
    shareButton.style.cssText = `
        background: #38b2ac;
        color: white;
        margin-top: 0.5rem;
    `;
    shareButton.textContent = 'แชร์';
    shareButton.addEventListener('click', function() {
        const productName = card.querySelector('h3').textContent;
        shareOnSocial('facebook', window.location.href, `ดูสินค้า ${productName} จากหัวใจไทย`);
    });
    
    card.querySelector('.product-actions').appendChild(shareButton);
});

// Add smooth reveal animation for sections
const revealSections = document.querySelectorAll('section');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

revealSections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    revealObserver.observe(section);
});

// Add donation counter animation
function animateDonationCounter() {
    const counters = document.querySelectorAll('.donation-counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.floor(current).toLocaleString('th-TH');
                setTimeout(updateCounter, 20);
            } else {
                counter.textContent = target.toLocaleString('th-TH');
            }
        };
        
        updateCounter();
    });
}

// Initialize donation counter when it comes into view
const donationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateDonationCounter();
            donationObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observe donation section if it exists
const donationSection = document.querySelector('.donation-section');
if (donationSection) {
    donationObserver.observe(donationSection);
} 

// Login Modal Logic
document.addEventListener('DOMContentLoaded', function() {
    // Login Modal Logic
    const loginBtn = document.querySelector('.btn-login.nav-login');
    const loginModal = document.getElementById('loginModal');
    const closeLoginModal = document.getElementById('closeLoginModal');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');

    function showLoginForm() {
        if (loginForm) loginForm.style.display = '';
        if (registerForm) registerForm.style.display = 'none';
    }
    function showRegisterForm() {
        if (loginForm) loginForm.style.display = 'none';
        if (registerForm) registerForm.style.display = '';
    }
    if (showRegister) {
        showRegister.addEventListener('click', function(e) {
            e.preventDefault();
            showRegisterForm();
        });
    }
    if (showLogin) {
        showLogin.addEventListener('click', function(e) {
            e.preventDefault();
            showLoginForm();
        });
    }
    showLoginForm(); // default

    // Registration logic (demo: store users in localStorage)
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('registerName').value.trim();
            const email = document.getElementById('registerEmail').value.trim();
            const password = document.getElementById('registerPassword').value;
            if (!name || !email || !password) {
                showLoginError('กรุณากรอกข้อมูลให้ครบถ้วน');
                return;
            }
            if (!isValidEmail(email)) {
                showLoginError('รูปแบบอีเมลไม่ถูกต้อง');
                return;
            }
            // Get users from localStorage
            let users = JSON.parse(localStorage.getItem('users') || '[]');
            if (users.find(u => u.email === email)) {
                showLoginError('อีเมลนี้ถูกใช้ไปแล้ว');
                return;
            }
            users.push({ name, email, password });
            localStorage.setItem('users', JSON.stringify(users));
            // Auto-login after registration
            localStorage.setItem('userLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            updateLoginButton();
            showLoginSuccess('สมัครสมาชิกสำเร็จ! กำลังเข้าสู่ระบบ...');
            setTimeout(() => {
                loginModal.style.display = 'none';
                registerForm.reset();
                showLoginForm();
                afterLoginSuccess();
            }, 1500);
        });
    }

    if (loginBtn && loginModal && closeLoginModal) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.style.display = 'flex';
        });
        closeLoginModal.addEventListener('click', function() {
            loginModal.style.display = 'none';
        });
        window.addEventListener('click', function(event) {
            if (event.target === loginModal) {
                loginModal.style.display = 'none';
            }
        });
        // Enhanced login form handling
        if (loginForm) {
            loginForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                const email = document.getElementById('loginEmail').value;
                const password = document.getElementById('loginPassword').value;
                // Basic validation
                if (!email || !password) {
                    showLoginError('กรุณากรอกอีเมลและรหัสผ่าน');
                    return;
                }
                if (!isValidEmail(email)) {
                    showLoginError('รูปแบบอีเมลไม่ถูกต้อง');
                    return;
                }
                try {
                    // Show loading state
                    const submitBtn = loginForm.querySelector('button[type="submit"]');
                    const originalText = submitBtn.textContent;
                    submitBtn.textContent = 'กำลังเข้าสู่ระบบ...';
                    submitBtn.disabled = true;
                    // Simulate API call (replace with your actual authentication endpoint)
                    const success = await authenticateUser(email, password);
                    if (success) {
                        // Store user session
                        localStorage.setItem('userLoggedIn', 'true');
                        localStorage.setItem('userEmail', email);
                        // Update UI for logged in state
                        updateLoginButton();
                        // Show success message
                        showLoginSuccess('เข้าสู่ระบบสำเร็จ');
                        // Close modal after delay
                        setTimeout(() => {
                            loginModal.style.display = 'none';
                            loginForm.reset();
                            afterLoginSuccess();
                        }, 1500);
                    } else {
                        showLoginError('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
                    }
                } catch (error) {
                    showLoginError('เกิดข้อผิดพลาดในการเข้าสู่ระบบ กรุณาลองใหม่อีกครั้ง');
                } finally {
                    // Reset button state
                    const submitBtn = loginForm.querySelector('button[type="submit"]');
                    submitBtn.textContent = 'เข้าสู่ระบบ';
                    submitBtn.disabled = false;
                }
            });
        }
    }
});

// Authentication function (replace with your actual API)
async function authenticateUser(email, password) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    // Check demo credentials
    const validCredentials = [
        { email: 'admin@hopenest.org', password: 'admin123' },
        { email: 'user@example.com', password: 'password123' }
    ];
    // Check registered users
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === email && u.password === password)) return true;
    return validCredentials.some(cred => cred.email === email && cred.password === password);
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show login error
function showLoginError(message) {
    // Remove existing error messages
    const existingError = document.querySelector('.login-error');
    if (existingError) existingError.remove();
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'login-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = 'color: #e53e3e; background: #fed7d7; padding: 0.5rem; border-radius: 4px; margin-bottom: 1rem; font-size: 0.9rem;';
    
    const form = document.getElementById('loginForm');
    form.insertBefore(errorDiv, form.firstChild);
}

// Show login success
function showLoginSuccess(message) {
    // Remove existing messages
    const existingMessage = document.querySelector('.login-success');
    if (existingMessage) existingMessage.remove();
    
    const successDiv = document.createElement('div');
    successDiv.className = 'login-success';
    successDiv.textContent = message;
    successDiv.style.cssText = 'color: #38a169; background: #c6f6d5; padding: 0.5rem; border-radius: 4px; margin-bottom: 1rem; font-size: 0.9rem;';
    
    const form = document.getElementById('loginForm');
    form.insertBefore(successDiv, form.firstChild);
}

// Update login button based on authentication state
function updateLoginButton() {
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    const loginBtn = document.querySelector('.btn-login.nav-login');
    
    if (isLoggedIn) {
        const userEmail = localStorage.getItem('userEmail');
        loginBtn.textContent = `สวัสดี ${userEmail.split('@')[0]}`;
        loginBtn.href = '#profile';
        loginBtn.classList.add('logged-in');
    } else {
        loginBtn.textContent = 'Log In';
        loginBtn.href = '#login';
        loginBtn.classList.remove('logged-in');
    }
}

// Check authentication state on page load
document.addEventListener('DOMContentLoaded', function() {
    updateLoginButton();
});

// Logout functionality
function logout() {
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userEmail');
    updateLoginButton();
    window.location.reload();
}

// Add logout to window for global access
window.logout = logout; 

// --- Cart/Trolley Logic ---
let cartBtn = document.getElementById('cartBtn');
let cartModal = document.getElementById('cartModal');
let closeCartModal = document.getElementById('closeCartModal');
let cartCount = document.getElementById('cartCount');
let cartItemsDiv = document.getElementById('cartItems');
let cartTotalDiv = document.getElementById('cartTotal');
let checkoutBtn = document.getElementById('checkoutBtn');

function getCart() {
    return JSON.parse(localStorage.getItem('cartItems') || '[]');
}
function setCart(items) {
    localStorage.setItem('cartItems', JSON.stringify(items));
}
function updateCartCount() {
    const items = getCart();
    const total = items.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = total;
}
function renderCart() {
    const items = getCart();
    console.log('Rendering cart. Items:', items);
    cartItemsDiv.innerHTML = '';
    if (items.length === 0) {
        cartItemsDiv.innerHTML = '<div style="text-align:center;color:#888;">ไม่มีสินค้าในตะกร้า</div>';
        cartTotalDiv.textContent = '';
        return;
    }
    let total = 0;
    items.forEach((item, idx) => {
        total += item.price * item.qty;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">฿${item.price.toLocaleString()}</div>
                <div class="cart-qty-controls">
                    <button class="cart-qty-btn cart-qty-minus" data-idx="${idx}" aria-label="ลดจำนวน">-</button>
                    <span class="cart-qty-value">${item.qty}</span>
                    <button class="cart-qty-btn cart-qty-plus" data-idx="${idx}" aria-label="เพิ่มจำนวน">+</button>
                </div>
            </div>
            <button class="cart-item-remove" data-idx="${idx}">ลบ</button>
        `;
        cartItemsDiv.appendChild(div);
    });
    cartTotalDiv.textContent = `รวมทั้งหมด: ฿${total.toLocaleString()}`;
}
function addToCart(product) {
    let items = getCart();
    const idx = items.findIndex(i => i.title === product.title);
    if (idx > -1) {
        items[idx].qty += 1;
    } else {
        items.push({ ...product, qty: 1 });
    }
    setCart(items);
    updateCartCount();
    showNotification(`เพิ่ม ${product.title} ลงในตะกร้าแล้ว!`, 'success');
}
function removeFromCart(idx) {
    let items = getCart();
    items.splice(idx, 1);
    setCart(items);
    updateCartCount();
    renderCart();
}
// Ensure cart elements are selected after DOM is loaded
function setupCartElements() {
    cartBtn = document.getElementById('cartBtn');
    cartModal = document.getElementById('cartModal');
    closeCartModal = document.getElementById('closeCartModal');
    cartCount = document.getElementById('cartCount');
    cartItemsDiv = document.getElementById('cartItems');
    cartTotalDiv = document.getElementById('cartTotal');
    checkoutBtn = document.getElementById('checkoutBtn');

    // Open/close cart modal
    if (cartBtn && cartModal && closeCartModal) {
        cartBtn.addEventListener('click', () => {
            renderCart();
            cartModal.style.display = 'flex';
        });
        closeCartModal.addEventListener('click', () => {
            cartModal.style.display = 'none';
        });
        window.addEventListener('click', function(event) {
            if (event.target === cartModal) {
                cartModal.style.display = 'none';
            }
        });
    }
    // Remove item from cart and handle quantity changes
    if (cartItemsDiv) {
        cartItemsDiv.addEventListener('click', function(e) {
            if (e.target.classList.contains('cart-item-remove')) {
                const idx = parseInt(e.target.getAttribute('data-idx'));
                removeFromCart(idx);
            }
            if (e.target.classList.contains('cart-qty-plus')) {
                const idx = parseInt(e.target.getAttribute('data-idx'));
                let items = getCart();
                items[idx].qty += 1;
                setCart(items);
                updateCartCount();
                renderCart();
            }
            if (e.target.classList.contains('cart-qty-minus')) {
                const idx = parseInt(e.target.getAttribute('data-idx'));
                let items = getCart();
                items[idx].qty -= 1;
                if (items[idx].qty <= 0) {
                    items.splice(idx, 1);
                }
                setCart(items);
                updateCartCount();
                renderCart();
            }
        });
    }
    // Checkout button (demo)
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            showNotification('ขอบคุณสำหรับการสั่งซื้อ! (ฟีเจอร์สาธิต)', 'success');
            setCart([]);
            updateCartCount();
            renderCart();
            setTimeout(() => {
                cartModal.style.display = 'none';
            }, 1200);
        });
    }
}
// Add to cart from product cards
const addCartBtns = document.querySelectorAll('.product-actions .btn-secondary');
addCartBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const card = this.closest('.product-card');
        const title = card.querySelector('h3').textContent;
        const priceText = card.querySelector('.product-price').textContent.replace(/[^\d]/g, '');
        const price = parseInt(priceText);
        addToCart({ title, price });
    });
});
// On page load
updateCartCount();
document.addEventListener('DOMContentLoaded', function() {
    setupCartElements();
    updateCartCount();
}); 

// --- Checkout Modal Logic ---
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckoutModal = document.getElementById('closeCheckoutModal');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutSummary = document.getElementById('checkoutSummary');

if (checkoutBtn && checkoutModal && closeCheckoutModal) {
    checkoutBtn.addEventListener('click', function(e) {
        if (!isUserLoggedIn()) {
            e.preventDefault();
            pendingAction = () => checkoutBtn.click();
            cartModal.style.display = 'none';
            loginModal.style.display = 'flex';
            showNotification('กรุณาเข้าสู่ระบบก่อนสั่งซื้อสินค้า', 'error');
            return;
        }
        // Only allow checkout if cart has items
        if (getCart().length === 0) {
            showNotification('กรุณาเพิ่มสินค้าในตะกร้าก่อน', 'error');
            return;
        }
        cartModal.style.display = 'none';
        checkoutModal.style.display = 'flex';
        checkoutForm.style.display = '';
        checkoutSummary.style.display = 'none';
        checkoutForm.reset();
    });
    closeCheckoutModal.addEventListener('click', function() {
        checkoutModal.style.display = 'none';
    });
    window.addEventListener('click', function(event) {
        if (event.target === checkoutModal) {
            checkoutModal.style.display = 'none';
        }
    });
}
if (checkoutForm) {
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        // Validate
        const name = checkoutForm.checkoutName.value.trim();
        const address = checkoutForm.checkoutAddress.value.trim();
        const phone = checkoutForm.checkoutPhone.value.trim();
        const email = checkoutForm.checkoutEmail.value.trim();
        if (!name || !address || !phone || !email) {
            showNotification('กรุณากรอกข้อมูลให้ครบถ้วน', 'error');
            return;
        }
        // Show summary
        const cart = getCart();
        let summaryHtml = `<h3>สรุปรายการสั่งซื้อ</h3><ul>`;
        let total = 0;
        cart.forEach(item => {
            summaryHtml += `<li>${item.title} x ${item.qty} = ฿${(item.price * item.qty).toLocaleString()}</li>`;
            total += item.price * item.qty;
        });
        summaryHtml += `</ul><div style='margin-top:0.7rem;font-weight:600;'>รวมทั้งหมด: ฿${total.toLocaleString()}</div>`;
        summaryHtml += `<div style='margin-top:1.2rem;'><b>ชื่อ:</b> ${name}<br><b>ที่อยู่:</b> ${address}<br><b>โทร:</b> ${phone}<br><b>อีเมล:</b> ${email}</div>`;
        summaryHtml += `<div style='margin-top:1.5rem; color:#38a169; font-size:1.1rem; font-weight:600;'>ขอบคุณสำหรับการสั่งซื้อ!<br>เราจะติดต่อกลับไปเร็วๆ นี้</div>`;
        checkoutSummary.innerHTML = summaryHtml;
        checkoutForm.style.display = 'none';
        checkoutSummary.style.display = '';
        setCart([]);
        updateCartCount();
        renderCart();
        recordUserOrder(total);
        renderRankingBoard();
    });
} 

// Helper: check login status
function isUserLoggedIn() {
    return localStorage.getItem('userLoggedIn') === 'true';
}

// Store pending action if login is required
let pendingAction = null;

// After successful login, run pending action if any
function afterLoginSuccess() {
    if (typeof pendingAction === 'function') {
        setTimeout(() => {
            pendingAction();
            pendingAction = null;
        }, 500);
    }
} 

// --- User Ranking Board Logic ---
function recordUserOrder(total) {
    const email = localStorage.getItem('userEmail');
    if (!email) return;
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    let user = users.find(u => u.email === email);
    if (!user) {
        // If not registered, create a guest user
        user = { name: email.split('@')[0], email, password: '', orders: 0, spent: 0 };
        users.push(user);
    }
    user.orders = (user.orders || 0) + 1;
    user.spent = (user.spent || 0) + total;
    localStorage.setItem('users', JSON.stringify(users));
}
function renderRankingBoard() {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    users = users.filter(u => u.orders > 0 || u.spent > 0);
    users.sort((a, b) => b.spent - a.spent);
    const tbody = document.querySelector('#rankingTable tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">ยังไม่มีข้อมูลการสั่งซื้อ</td></tr>';
        return;
    }
    users.forEach((u, i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${i + 1}</td>
            <td>${u.name || '-'}</td>
            <td>${u.email}</td>
            <td>${u.orders || 0}</td>
            <td>${u.spent ? u.spent.toLocaleString() : 0}</td>
        `;
        tbody.appendChild(tr);
    });
}
// Call renderRankingBoard on page load and after each order
renderRankingBoard(); 