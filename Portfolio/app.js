// EmailJS Configuration
const EMAILJS_CONFIG = {
  PUBLIC_KEY: 'YOUR_PUBLIC_KEY',     // Replace with your EmailJS Public Key
  SERVICE_ID: 'YOUR_SERVICE_ID',     // Replace with your EmailJS Service ID
  TEMPLATE_ID: 'YOUR_TEMPLATE_ID'    // Replace with your EmailJS Template ID
};

// Initialize EmailJS if key is provided
if (EMAILJS_CONFIG.PUBLIC_KEY && EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
  emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
}

/* ==========================================
   Janani Portfolio Interactive Script
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. PRELOADER FADE OUT
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('fade-out');
    }, 400);
  });
  // Fallback in case load event fired early
  setTimeout(() => {
    if (!preloader.classList.contains('fade-out')) {
      preloader.classList.add('fade-out');
    }
  }, 1500);

  // 2. HERO TEXT ROTATOR
  const rotatingTitle = document.getElementById('rotating-job-title');
  if (rotatingTitle) {
    const jobs = ["CYBER SECURITY", "AI TOOLS EXPLORER", "WEB DEVELOPER"];
    let jobIndex = 0;

    setInterval(() => {
      // Fade out
      rotatingTitle.classList.add('fade-out-text');
      
      setTimeout(() => {
        // Change text
        jobIndex = (jobIndex + 1) % jobs.length;
        rotatingTitle.textContent = jobs[jobIndex];
        // Fade back in
        rotatingTitle.classList.remove('fade-out-text');
      }, 350); // matches the CSS transition time
    }, 3000);
  }

  // 3. STICKY NAVBAR & NAVIGATION SCROLL SPY
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Sticky Class Toggle
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll Spy active navigation state
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });

  // 4. MOBILE BURGER MENU
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // 5. INTERSECTION OBSERVER FOR SCROLL REVEAL
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Trigger skill progress bars loading inside skill cards when they reveal
        if (entry.target.id === 'skills') {
          loadSkillProgressBars();
        }
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  function loadSkillProgressBars() {
    const bars = document.querySelectorAll('.skill-progress');
    bars.forEach(bar => {
      // Progress width is loaded from the inline styles that were compiled in index.html
      const progress = bar.style.width;
      bar.style.width = '0';
      setTimeout(() => {
        bar.style.width = progress;
      }, 100);
    });
  }

  // 6. PROJECT INTERACTIVE DEMOS
  
  // Demo 1: BridgeAI Task & Progress Circle Interaction
  const bridgeCheckboxes = document.querySelectorAll('.task-checkbox-label input');
  const bridgeProgressFill = document.getElementById('bridge-progress-fill');
  const bridgePctText = document.getElementById('bridge-pct-text');

  function updateBridgeProgress() {
    if (!bridgeCheckboxes.length || !bridgeProgressFill || !bridgePctText) return;
    
    let totalWeight = 0;
    let checkedWeight = 0;
    
    bridgeCheckboxes.forEach(cb => {
      const weight = parseInt(cb.getAttribute('data-weight')) || 0;
      totalWeight += weight;
      
      // Update check class on parent item
      const taskItem = cb.closest('.bridge-task-item');
      if (taskItem) {
        if (cb.checked) {
          taskItem.classList.add('task-checked');
          checkedWeight += weight;
        } else {
          taskItem.classList.remove('task-checked');
        }
      }
    });
    
    // Calculate percentage (scale to match weighted sums if any difference, but total is 100)
    const pct = Math.round((checkedWeight / totalWeight) * 100);
    bridgePctText.textContent = `${pct}%`;
    
    // SVG circular stroke-dashoffset animation
    // Circumference is 2 * PI * r = 2 * 3.14159 * 30 = 188.5
    const circumference = 188.5;
    const offset = circumference - (pct / 100) * circumference;
    bridgeProgressFill.style.strokeDashoffset = offset;
  }

  // Bind change listeners to checkboxes
  bridgeCheckboxes.forEach(cb => {
    cb.addEventListener('change', updateBridgeProgress);
  });

  // Initialize BridgeAI progress
  updateBridgeProgress();

  // Demo 2: n8n Flow Visualization Simulation
  const n8nNodes = [
    document.getElementById('n8n-v2-webhook'),
    document.getElementById('n8n-v2-sheets'),
    document.getElementById('n8n-v2-openai'),
    document.getElementById('n8n-v2-gmail')
  ];
  const n8nProgressLine = document.getElementById('n8n-v2-progress-line');
  let n8nSimulationRunning = false;

  function runN8nSimulation() {
    if (n8nSimulationRunning) return;
    n8nSimulationRunning = true;

    if (!n8nNodes[0] || !n8nProgressLine) {
      n8nSimulationRunning = false;
      return;
    }

    // Reset States
    n8nNodes.forEach(node => {
      if (node) node.classList.remove('active');
    });
    n8nProgressLine.style.setProperty('--n8n-progress', '0%');

    // Step 1: Webhook active
    n8nNodes[0].classList.add('active');

    // Step 2: Webhook to Sheets (33% progress)
    setTimeout(() => {
      n8nProgressLine.style.setProperty('--n8n-progress', '33%');
      if (n8nNodes[1]) n8nNodes[1].classList.add('active');
    }, 1000);

    // Step 3: Sheets to OpenAI (66% progress)
    setTimeout(() => {
      n8nProgressLine.style.setProperty('--n8n-progress', '66%');
      if (n8nNodes[2]) n8nNodes[2].classList.add('active');
    }, 2000);

    // Step 4: OpenAI to Gmail (100% progress)
    setTimeout(() => {
      n8nProgressLine.style.setProperty('--n8n-progress', '100%');
      if (n8nNodes[3]) n8nNodes[3].classList.add('active');
    }, 3000);

    // Step 5: Hold state and then reset
    setTimeout(() => {
      n8nNodes.forEach(node => {
        if (node) node.classList.remove('active');
      });
      n8nProgressLine.style.setProperty('--n8n-progress', '0%');
      n8nSimulationRunning = false;
    }, 6000);
  }

  // Bind click trigger to nodes to run simulation
  n8nNodes.forEach(node => {
    if (node) {
      node.addEventListener('click', runN8nSimulation);
    }
  });

  // Auto-run simulation every 8 seconds
  setInterval(runN8nSimulation, 8000);
  // Auto-run once shortly after page load
  setTimeout(runN8nSimulation, 1500);


  // 7. CONTACT FORM INTEGRATION WITH EMAILJS
  const contactForm = document.getElementById('contact-form');
  const contactSubmitBtn = document.getElementById('contact-submit-btn');
  const successToast = document.getElementById('success-toast');
  const errorToast = document.getElementById('error-toast');

  if (contactForm && contactSubmitBtn) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Disable submit button and show loading spinner
      const originalBtnHTML = contactSubmitBtn.innerHTML;
      contactSubmitBtn.disabled = true;
      contactSubmitBtn.innerHTML = `
        Sending...
        <div class="spinner-ring" style="width:16px; height:16px; border-width:2px; display:inline-block; margin-left:8px;"></div>
      `;

      // Check if running in Demo Fallback Mode (keys are placeholder values)
      const isDemoMode = !EMAILJS_CONFIG.PUBLIC_KEY || 
                         EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_PUBLIC_KEY' || 
                         !EMAILJS_CONFIG.SERVICE_ID || 
                         EMAILJS_CONFIG.SERVICE_ID === 'YOUR_SERVICE_ID' ||
                         !EMAILJS_CONFIG.TEMPLATE_ID || 
                         EMAILJS_CONFIG.TEMPLATE_ID === 'YOUR_TEMPLATE_ID';

      if (isDemoMode) {
        console.warn("EmailJS is not fully configured. Running contact form in Demo Fallback Mode.");
        setTimeout(() => {
          // Restore Button State
          contactSubmitBtn.disabled = false;
          contactSubmitBtn.innerHTML = originalBtnHTML;

          // Show Success Toast Notification with Demo mark
          const successMsg = successToast.querySelector('.toast-msg');
          const originalText = successMsg.textContent;
          successMsg.textContent = "Demo: Message simulated successfully!";
          successToast.classList.add('show');
          
          // Reset Form Inputs
          contactForm.reset();

          // Hide Toast after 4 seconds
          setTimeout(() => {
            successToast.classList.remove('show');
            successMsg.textContent = originalText;
          }, 4000);
        }, 1500);
      } else {
        // Send the email using EmailJS SDK
        emailjs.sendForm(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, contactForm)
          .then(() => {
            // Restore Button State
            contactSubmitBtn.disabled = false;
            contactSubmitBtn.innerHTML = originalBtnHTML;

            // Show Success Toast Notification
            successToast.classList.add('show');
            
            // Reset Form Inputs
            contactForm.reset();

            // Hide Toast after 4 seconds
            setTimeout(() => {
              successToast.classList.remove('show');
            }, 4000);
          })
          .catch((error) => {
            console.error("EmailJS submission failure:", error);
            
            // Restore Button State
            contactSubmitBtn.disabled = false;
            contactSubmitBtn.innerHTML = originalBtnHTML;

            // Show Error Toast Notification
            errorToast.classList.add('show');

            // Hide Error Toast after 4 seconds
            setTimeout(() => {
              errorToast.classList.remove('show');
            }, 4000);
          });
      }
    });
  }

  // 8. AIRA AI CHATBOT SIDEBAR LOGIC

  const airaToggleBtn = document.getElementById('aira-toggle-btn');
  const airaCloseBtn = document.getElementById('aira-close-btn');
  const airaSidebar = document.getElementById('aira-sidebar');
  const airaChatBody = document.getElementById('aira-chat-body');
  const airaChatInput = document.getElementById('aira-chat-input');
  const airaSendBtn = document.getElementById('aira-send-btn');
  const airaSuggestions = document.getElementById('aira-suggestions');

  const navChatBtn = document.getElementById('nav-chat-btn');
  const heroCtaHire = document.getElementById('hero-cta-hire');
  const freelanceChatTrigger = document.getElementById('freelance-chat-trigger');

  // Suggestion list
  const suggestions = [
    "Tell me about Janani",
    "Show projects",
    "What technologies does she know?",
    "How can I contact her?",
    "Is she available for internships?"
  ];

  // Message history database
  let conversationHistory = [];

  // Initialize bot welcome on startup
  function initializeAira() {
    if (conversationHistory.length > 0) return; // Prevent double initialization
    
    showTypingIndicator();
    setTimeout(() => {
      removeTypingIndicator();
      addAiraMessage("Hi, I’m Aira — Janani’s AI portfolio assistant. I can guide you through her projects, skills, and experience.");
      loadSuggestions();
    }, 800);
  }

  // Load chips dynamically
  function loadSuggestions() {
    airaSuggestions.innerHTML = '';
    suggestions.forEach(sug => {
      const chip = document.createElement('button');
      chip.className = 'suggestion-chip';
      chip.textContent = sug;
      chip.addEventListener('click', () => {
        handleUserMessage(sug);
      });
      airaSuggestions.appendChild(chip);
    });
  }

  // Add Message Bubbles
  function addAiraMessage(text, hasActions = false, actionTarget = '', actionLabel = '') {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg assistant';

    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'chat-bubble';
    bubbleDiv.textContent = text;

    if (hasActions && actionTarget && actionLabel) {
      const actionBtn = document.createElement('button');
      actionBtn.className = 'btn btn-primary';
      actionBtn.style.marginTop = '0.75rem';
      actionBtn.style.padding = '0.4rem 0.8rem';
      actionBtn.style.fontSize = '0.8rem';
      actionBtn.style.width = '100%';
      actionBtn.textContent = actionLabel;
      actionBtn.addEventListener('click', () => {
        const targetEl = document.querySelector(actionTarget);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
        closeAira();
      });
      bubbleDiv.appendChild(actionBtn);
    }

    msgDiv.appendChild(bubbleDiv);

    const timeSpan = document.createElement('span');
    timeSpan.className = 'chat-time';
    timeSpan.textContent = time;
    msgDiv.appendChild(timeSpan);

    airaChatBody.appendChild(msgDiv);
    scrollToBottom();
    conversationHistory.push({ role: 'assistant', text });
  }

  function addUserMessage(text) {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg user';
    msgDiv.innerHTML = `
      <div class="chat-bubble">${text}</div>
      <span class="chat-time">${time}</span>
    `;
    airaChatBody.appendChild(msgDiv);
    scrollToBottom();
    conversationHistory.push({ role: 'user', text });
  }

  function showTypingIndicator() {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-msg assistant typing';
    msgDiv.id = 'aira-typing-indicator';
    msgDiv.innerHTML = `
      <div class="chat-bubble">
        <div class="typing-indicator"><span></span><span></span><span></span></div>
      </div>
    `;
    airaChatBody.appendChild(msgDiv);
    scrollToBottom();
  }

  function removeTypingIndicator() {
    const indicator = document.getElementById('aira-typing-indicator');
    if (indicator) {
      indicator.remove();
    }
  }

  function scrollToBottom() {
    airaChatBody.scrollTop = airaChatBody.scrollHeight;
  }

  // AI Response Rules Engine
  function generateBotResponse(userInput) {
    const cleanInput = userInput.toLowerCase();
    
    // Welcome/Intro
    if (cleanInput.includes('about') || cleanInput.includes('who is') || cleanInput.includes('introduce')) {
      return {
        text: "Janani is a BSc Computer Science with Cyber Security student at Dr. SNS Rajalakshmi College (9.4 CGPA). She is a passionate tech learner focusing on secure technologies, freelance development, AI solutions, and web development. Would you like to read her profile card?",
        action: true,
        target: "#about",
        label: "View Profile Card"
      };
    }
    
    // Projects
    if (cleanInput.includes('project') || cleanInput.includes('portfolio') || cleanInput.includes('creations') || cleanInput.includes('work')) {
      return {
        text: "Janani has worked on several practical projects including an AI Client-Team Communication Interface (Python/AI), Freelance Web Integrations (Google sheets/Gmail API), LeetCode algorithm tracking, and Hackathon rapid prototypes. I can scroll you to the showcase section!",
        action: true,
        target: "#projects",
        label: "Jump to Projects"
      };
    }
    
    // Certifications
    if (cleanInput.includes('cert') || cleanInput.includes('course') || cleanInput.includes('deloitte') || cleanInput.includes('ibm')) {
      return {
        text: "Janani is constantly expanding her knowledge through specialized courses and cybersecurity programs. Feel free to contact her to discuss her certifications or request her full resume!",
        action: true,
        target: "#contact",
        label: "Contact Janani"
      };
    }
    
    // Technologies / Languages
    if (cleanInput.includes('tech') || cleanInput.includes('skill') || cleanInput.includes('know') || cleanInput.includes('python') || cleanInput.includes('code') || cleanInput.includes('language')) {
      return {
        text: "Her core technical skills are Python, SQL, C++, HTML/CSS, freelance projects, and Prompt Engineering. She is currently expanding foundations in JavaScript and Kali Linux basics.",
        action: true,
        target: "#skills",
        label: "Explore Skills Grid"
      };
    }

    // Contact
    if (cleanInput.includes('contact') || cleanInput.includes('email') || cleanInput.includes('reach') || cleanInput.includes('linkedin') || cleanInput.includes('instagram') || cleanInput.includes('github') || cleanInput.includes('phone') || cleanInput.includes('call')) {
      return {
        text: "You can reach Build To Core at build2coreagency@gmail.com, call or message at +91 7904453628, or connect on LinkedIn and Instagram (instagram-buildcore.ag).",
        action: true,
        target: "#contact",
        label: "Contact Build To Core"
      };
    }

    // Internships
    if (cleanInput.includes('intern') || cleanInput.includes('job') || cleanInput.includes('hir') || cleanInput.includes('avail')) {
      return {
        text: "Yes! Janani is actively seeking summer internships and learning opportunities in Cyber Security, IT workflows, and Web Development. She holds a 9.4 CGPA and is ready to collaborate. Let me show you her contact info.",
        action: true,
        target: "#contact",
        label: "View Contact Info"
      };
    }

    // Freelancing / Build To Core
    if (cleanInput.includes('freelance') || cleanInput.includes('build to core') || cleanInput.includes('collab') || cleanInput.includes('team') || cleanInput.includes('service') || cleanInput.includes('work with')) {
      return {
        text: "Build To Core is a passionate student web development team building modern, responsive, and visually engaging digital experiences. They collaborate on real-world projects focused on clean design, smooth user experiences, and creative web solutions. If you'd like to collaborate or inquire about projects, let me open the contact section!",
        action: true,
        target: "#contact",
        label: "Contact Build To Core"
      };
    }

    // Default response
    return {
      text: "I'm Aira, Janani's digital assistant. I can guide you through her projects, skills, timelines, or contact information. Please type a specific question or click one of the suggestions below!",
      action: false,
      target: "",
      label: ""
    };
  }

  // Handle User Input messages
  function handleUserMessage(messageText) {
    if (!messageText.trim()) return;
    
    addUserMessage(messageText);
    showTypingIndicator();
    
    // Simulate thinking delay
    setTimeout(() => {
      removeTypingIndicator();
      const botResponse = generateBotResponse(messageText);
      addAiraMessage(botResponse.text, botResponse.action, botResponse.target, botResponse.label);
    }, 1100);
  }

  // Bind Sidebar Actions
  airaSendBtn.addEventListener('click', () => {
    const text = airaChatInput.value;
    handleUserMessage(text);
    airaChatInput.value = '';
  });

  airaChatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const text = airaChatInput.value;
      handleUserMessage(text);
      airaChatInput.value = '';
    }
  });

  // Open / Close Bindings
  function openAira() {
    airaSidebar.classList.add('open');
    document.getElementById('chat-icon-open').style.display = 'none';
    document.getElementById('chat-icon-close').style.display = 'block';
    initializeAira();
  }

  function closeAira() {
    airaSidebar.classList.remove('open');
    document.getElementById('chat-icon-open').style.display = 'block';
    document.getElementById('chat-icon-close').style.display = 'none';
  }

  airaToggleBtn.addEventListener('click', () => {
    if (airaSidebar.classList.contains('open')) {
      closeAira();
    } else {
      openAira();
    }
  });

  airaCloseBtn.addEventListener('click', closeAira);

  // Trigger Aira sidebar with pre-filled inputs
  navChatBtn.addEventListener('click', openAira);
  
  if (heroCtaHire) {
    heroCtaHire.addEventListener('click', () => {
      openAira();
      setTimeout(() => {
        handleUserMessage("Is she available for internships?");
      }, 600);
    });
  }

  if (freelanceChatTrigger) {
    freelanceChatTrigger.addEventListener('click', () => {
      openAira();
      setTimeout(() => {
        handleUserMessage("What services does Build To Core offer?");
      }, 600);
    });
  }

  // 9. GLACIER MOUSE-FOLLOW SPOTLIGHT CONTROLLER
  const mouseGlow = document.getElementById('bg-mouse-glow');
  if (mouseGlow) {
    const isTouchDevice = window.matchMedia('(hover: none)').matches;
    
    if (!isTouchDevice) {
      let mouseX = 0;
      let mouseY = 0;
      let currentX = 0;
      let currentY = 0;
      let isMoving = false;
 
      // Show mouse glow and track coordinates
      document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        if (!isMoving) {
          isMoving = true;
          mouseGlow.style.opacity = '1';
          updateSpotlight();
        }
      });

      // Hide spotlight when mouse leaves the document window
      document.addEventListener('mouseleave', () => {
        mouseGlow.style.opacity = '0';
      });

      // Smooth interpolation using requestAnimationFrame
      function updateSpotlight() {
        const ease = 0.08; // smooth easing factor
        currentX += (mouseX - currentX) * ease;
        currentY += (mouseY - currentY) * ease;

        mouseGlow.style.left = `${currentX}px`;
        mouseGlow.style.top = `${currentY}px`;

        const dx = mouseX - currentX;
        const dy = mouseY - currentY;
        
        // Continue animating if position hasn't converged
        if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
          requestAnimationFrame(updateSpotlight);
        } else {
          isMoving = false;
        }
      }
    } else {
      mouseGlow.style.display = 'none';
    }
  }

  // 10. HIGH-FASHION EDITORIAL PARALLAX CONTROLLER
  const heroSection = document.getElementById('home');
  const heroBgText = document.getElementById('hero-bg-text');
  const editorialImageContainer = document.getElementById('editorial-image-container');
  const editorialPortraitImage = document.getElementById('editorial-portrait-image');
  const editorialAmbientGlow = document.querySelector('.editorial-ambient-glow');

  if (heroSection) {
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let isHovering = false;
    let animationFrameId = null;

    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      // Normalize coordinates to range [-0.5, 0.5] relative to center of the hero section
      mouseX = (e.clientX - rect.left) / rect.width - 0.5;
      mouseY = (e.clientY - rect.top) / rect.height - 0.5;
      isHovering = true;

      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(updateParallax);
      }
    });

    heroSection.addEventListener('mouseleave', () => {
      isHovering = false;
      mouseX = 0;
      mouseY = 0;
      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(updateParallax);
      }
    });

    function updateParallax() {
      // Easing speed
      const ease = 0.08;
      currentX += (mouseX - currentX) * ease;
      currentY += (mouseY - currentY) * ease;

      // 1. Shift the background giant "CYBER" text in the opposite direction (Parallax depth)
      if (heroBgText) {
        const bgShiftX = currentX * -60; // Up to 30px offset left/right
        const bgShiftY = currentY * -30; // Up to 15px offset top/bottom
        heroBgText.style.transform = `translate(calc(-50% + ${bgShiftX}px), calc(-50% + ${bgShiftY}px))`;
      }

      // 2. Apply 3D tilt and translation to the Portrait Container
      if (editorialImageContainer) {
        const tiltX = currentX * 10; // Up to 5 degrees Y rotation
        const tiltY = -currentY * 10; // Up to 5 degrees X rotation
        const translateContainerX = currentX * 15; // Up to 7.5px shift
        const translateContainerY = currentY * 15;
        editorialImageContainer.style.transform = `rotateY(${tiltX}deg) rotateX(${tiltY}deg) translate3d(${translateContainerX}px, ${translateContainerY}px, 0)`;
      }

      // 3. Translate the internal Portrait Image in the opposite direction to create internal perspective depth (window effect)
      if (editorialPortraitImage) {
        const imgShiftX = currentX * -12; // shift opposite to container tilt
        const imgShiftY = currentY * -12;
        editorialPortraitImage.style.transform = `scale(1.02) translate(${imgShiftX}px, ${imgShiftY}px)`;
      }

      // 4. Shift the ambient glow orb for extra dynamic lighting feel
      if (editorialAmbientGlow) {
        const glowShiftX = currentX * 25; // shift with the container for a dynamic lag feel
        const glowShiftY = currentY * 25;
        editorialAmbientGlow.style.transform = `translate3d(${glowShiftX}px, ${glowShiftY}px, 0)`;
      }

      const dx = mouseX - currentX;
      const dy = mouseY - currentY;

      // Continue animating if the cursor is active or we haven't fully settled back to zero
      if (isHovering || Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001) {
        animationFrameId = requestAnimationFrame(updateParallax);
      } else {
        // Smoothly returned to center. Reset inline styles so original CSS animations take back control or look clean
        currentX = 0;
        currentY = 0;
        if (heroBgText) heroBgText.style.transform = '';
        if (editorialImageContainer) editorialImageContainer.style.transform = '';
        if (editorialPortraitImage) editorialPortraitImage.style.transform = '';
        if (editorialAmbientGlow) editorialAmbientGlow.style.transform = '';
        animationFrameId = null;
      }
    }
  }

});
