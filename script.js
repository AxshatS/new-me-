document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. HEADER SCROLL EFFECT
       ========================================== */
    const header = document.getElementById('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    // Initial check in case page is loaded scrolled down
    handleScroll();


    /* ==========================================
       2. MOBILE MENU TOGGLE
       ========================================== */
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        menuToggle.classList.toggle('active');
        mainNav.classList.toggle('open');
        document.body.classList.toggle('no-scroll');
    };

    const closeMenu = () => {
        menuToggle.classList.remove('active');
        mainNav.classList.remove('open');
        document.body.classList.remove('no-scroll');
    };

    menuToggle.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });


    /* ==========================================
       3. ACTIVE NAV LINK ON SCROLL (SCROLLSPY)
       ========================================== */
    const sections = document.querySelectorAll('section[id]');
    
    const scrollSpy = () => {
        const scrollPosition = window.scrollY + 150; // Offset for header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (correspondingLink) {
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    correspondingLink.classList.add('active');
                }
            }
        });
    };

    window.addEventListener('scroll', scrollSpy);


    /* ==========================================
       4. SERVICES TAB SYSTEM
       ========================================== */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTabId = button.getAttribute('data-tab');

            // Update active button
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Update active pane
            tabPanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.getAttribute('id') === targetTabId) {
                    pane.classList.add('active');
                }
            });
        });
    });


    /* ==========================================
       5. FAQ ACCORDION
       ========================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const answer = question.nextElementSibling;
            const isExpanded = question.getAttribute('aria-expanded') === 'true';

            // Close other FAQs
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question) {
                    otherQuestion.setAttribute('aria-expanded', 'false');
                    otherQuestion.nextElementSibling.style.maxHeight = null;
                }
            });

            // Toggle current FAQ
            if (isExpanded) {
                question.setAttribute('aria-expanded', 'false');
                answer.style.maxHeight = null;
            } else {
                question.setAttribute('aria-expanded', 'true');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });


    /* ==========================================
       6. SCROLL REVEAL ANIMATIONS
       ========================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < triggerBottom) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    // Initial check to reveal elements already in view
    revealOnScroll();


    /* ==========================================
       7. BOOKING FORM VALIDATION & SUBMISSION
       ========================================== */
    const bookingForm = document.getElementById('booking-form');
    const submitBtn = document.getElementById('submit-btn');
    const successMsg = document.getElementById('success-msg');
    const errorMsg = document.getElementById('error-msg');
    
    // Set minimum date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic validation check
            if (!bookingForm.checkValidity()) {
                bookingForm.reportValidity();
                return;
            }

            // UI Feedback: Loading State
            submitBtn.disabled = true;
            submitBtn.textContent = 'Processing Request...';
            successMsg.style.display = 'none';
            errorMsg.style.display = 'none';

            // Extract form data
            const formData = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                service: document.getElementById('service').value,
                date: document.getElementById('date').value,
                time: document.getElementById('time').value,
                message: document.getElementById('message').value
            };

            // Simulate API Call
            setTimeout(() => {
                // Simulate success (you can replace this with an actual fetch call to a backend/formspree)
                const isSuccess = true; 

                if (isSuccess) {
                    // Show success message
                    successMsg.style.display = 'flex';
                    successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    
                    // Reset Form
                    bookingForm.reset();
                    
                    // Reset button state
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Send Booking Request';
                    
                    // Hide success message after 8 seconds
                    setTimeout(() => {
                        successMsg.style.display = 'none';
                    }, 8000);
                } else {
                    // Show error message
                    errorMsg.style.display = 'flex';
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Send Booking Request';
                }
            }, 1500);
        });
    }


    /* ==========================================
       8. PRELOADER FADE-OUT
       ========================================== */
    const preloader = document.getElementById('preloader');
    
    const fadeOutPreloader = () => {
        if (preloader && !preloader.classList.contains('fade-out')) {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 800); // Match transition duration in CSS
        }
    };

    // Fade out preloader when page is fully loaded
    window.addEventListener('load', fadeOutPreloader);

    // Fallback: Force fade out after 2.5 seconds in case load event takes too long
    setTimeout(fadeOutPreloader, 2500);


    /* ==========================================
       9. WHATSAPP DUMMY BOT
       ========================================== */
    const whatsappBtn = document.getElementById('whatsapp-btn');
    const whatsappChat = document.getElementById('whatsapp-chat');
    const chatCloseBtn = document.getElementById('chat-close-btn');
    const chatSendBtn = document.getElementById('chat-send-btn');
    const chatInput = document.getElementById('chat-input');
    const chatBody = document.getElementById('chat-body');
    const typingIndicator = document.getElementById('typing-indicator');
    const quickReplyBtns = document.querySelectorAll('.quick-reply-btn');
    const whatsappBadge = document.querySelector('.whatsapp-badge');

    // Helper: Scroll Chat to Bottom
    const scrollChatToBottom = () => {
        chatBody.scrollTop = chatBody.scrollHeight;
    };

    // Toggle Chat Window
    if (whatsappBtn && whatsappChat) {
        whatsappBtn.addEventListener('click', () => {
            whatsappChat.classList.toggle('open');
            if (whatsappChat.classList.contains('open')) {
                // Remove badge when opened
                if (whatsappBadge) {
                    whatsappBadge.style.display = 'none';
                }
                setTimeout(scrollChatToBottom, 100);
            }
        });
    }

    if (chatCloseBtn && whatsappChat) {
        chatCloseBtn.addEventListener('click', () => {
            whatsappChat.classList.remove('open');
        });
    }

    // Helper: Get Current Time String
    const getCurrentTime = () => {
        const now = new Date();
        let hours = now.getHours();
        let minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        minutes = minutes < 10 ? '0' + minutes : minutes;
        return `${hours}:${minutes} ${ampm}`;
    };

    // Helper: Append Message to Chat
    const appendMessage = (text, isUser = false) => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${isUser ? 'user-msg' : 'bot-msg'}`;
        
        messageDiv.innerHTML = `
            <div class="message-content">${text}</div>
            <span class="message-time">${getCurrentTime()}</span>
        `;
        
        // Insert before typing indicator
        chatBody.insertBefore(messageDiv, typingIndicator);
        scrollChatToBottom();
    };

    // Bot Response Logic
    const getBotResponse = (userMsg) => {
        const msg = userMsg.toLowerCase().trim();

        if (msg.includes('service') || msg.includes('price') || msg.includes('menu') || msg.includes('hair') || msg.includes('facial') || msg.includes('makeup')) {
            return `We offer a wide range of premium services:
            <br><br>
            • <strong>Hair Styling & Care</strong> (from ₹250)
            <br>
            • <strong>Skin & Facials</strong> (from ₹400)
            <br>
            • <strong>Makeup & Bridal</strong> (from ₹3,000)
            <br>
            • <strong>Grooming Packages</strong> (from ₹999)
            <br><br>
            You can view our complete price list in the <strong>Services</strong> section of our website! ✨`;
        }
        
        if (msg.includes('timing') || msg.includes('hour') || msg.includes('open') || msg.includes('close') || msg.includes('when')) {
            return `Our salon is open <strong>every day</strong> from <strong>9:00 AM to 8:30 PM</strong>. For bridal, groom, or special party packages, we can arrange early morning or late night sessions by appointment. 🕒`;
        }
        
        if (msg.includes('location') || msg.includes('address') || msg.includes('where') || msg.includes('map') || msg.includes('chirawa') || msg.includes('direction')) {
            return `We are located at <strong>Muslim Colony, Chirawa, Jhunjhunu, Rajasthan - 333026</strong>. 
            <br><br>
            You can view our exact location on the map in the <strong>Contact</strong> section below, or click <a href="https://maps.app.goo.gl/8rGof3xobvJqjCm89" target="_blank" rel="noopener" style="color: var(--accent-gold); text-decoration: underline;">here</a> to open Google Maps directly! 📍`;
        }
        
        if (msg.includes('book') || msg.includes('appointment') || msg.includes('reserve') || msg.includes('slot') || msg.includes('date')) {
            return `Booking a slot is easy! Just scroll down to our <strong>Book An Appointment</strong> form, select your date, time, and service, and submit. We will call you immediately to confirm. 
            <br><br>
            Alternatively, you can call us directly at <a href="tel:+919876543210" style="color: var(--accent-gold); font-weight: 600;">+91 98765 43210</a>. 📅`;
        }
        
        if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey') || msg.includes('greetings')) {
            return `Hello! Welcome to New Me Unisex Salon. How can I help you today? Feel free to ask about our services, timings, location, or bookings! 😊`;
        }

        // Default response
        return `Thank you for reaching out! A member of our styling team will get back to you shortly. 
        <br><br>
        For instant bookings or inquiries, please call us directly at <a href="tel:+919876543210" style="color: var(--accent-gold); font-weight: 600;">+91 98765 43210</a>. We look forward to welcoming you! 📞`;
    };

    // Trigger Bot Reply with Typing Effect
    const triggerBotReply = (userMsg) => {
        // Show typing indicator
        typingIndicator.style.display = 'flex';
        scrollChatToBottom();

        // Simulate typing delay
        setTimeout(() => {
            typingIndicator.style.display = 'none';
            const botReply = getBotResponse(userMsg);
            appendMessage(botReply, false);
        }, 1200);
    };

    // Handle Send Action
    const handleSendMessage = () => {
        const text = chatInput.value.trim();
        if (!text) return;

        appendMessage(text, true);
        chatInput.value = '';
        triggerBotReply(text);
    };

    // Send on Button Click
    if (chatSendBtn) {
        chatSendBtn.addEventListener('click', handleSendMessage);
    }

    // Send on Enter Key
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSendMessage();
            }
        });
    }

    // Handle Quick Replies
    quickReplyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const replyType = btn.getAttribute('data-reply');
            let userText = '';

            switch (replyType) {
                case 'services':
                    userText = 'What services do you offer?';
                    break;
                case 'timings':
                    userText = 'What are your salon timings?';
                    break;
                case 'location':
                    userText = 'Where is the salon located?';
                    break;
                case 'book':
                    userText = 'How can I book an appointment?';
                    break;
                default:
                    userText = btn.textContent;
            }

            appendMessage(userText, true);
            triggerBotReply(userText);
        });
    });

});

