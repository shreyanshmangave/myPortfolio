/**
 * PORTFOLIO CONTROLLER - APP.JS
 * Controls loading, custom cursors, typing effects, simulated terminal logging,
 * interactive packet flow simulation, forms, navigation active state, and floating terminal inputs.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize Lucide Icons
    lucide.createIcons();

    // 1. DUAL CUSTOM CURSOR
    initCustomCursor();

    // 2. LOADING SCREEN SEQUENCE
    startLoaderSequence();

    // 3. NAVIGATION & MOBILE HAMBURGER
    initNavigation();

    // 4. INTERSECTION OBSERVER FOR SKILL BARS
    initSkillBarsObserver();

    // 5. WIRESHARK SIMULATION ROW FEEDER
    initWiresharkSimulation();

    // 6. FLOATING SOC TERMINAL CONSOLE
    initFloatingTerminal();

    // 7. CONTACT FORM SIMULATOR
    initContactForm();

    // 8. PENTEST LAB EXPLOIT SIMULATOR
    initPentestSimulator();

    // 9. AWS ACCESS & NETWORK POLICY VISUALIZER
    initAWSSimulator();

});

/* ==========================================================================
   1. CUSTOM CURSOR
   ========================================================================== */
function initCustomCursor() {
    const cursor = document.getElementById('customCursor');
    const glow = document.getElementById('customCursorGlow');
    
    if (!cursor || !glow) return;

    // Track mouse coordinates
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        // Slightly delayed glow (lerp is handled by CSS transition on transform/left/top)
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });

    // Detect hoverable items
    const hoverElements = document.querySelectorAll('a, button, input, textarea, select, .tool-icon-box, .cyber-badge, .widget-minimize, .nav-logo');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            glow.classList.add('hover');
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            glow.classList.remove('hover');
        });
    });
}

/* ==========================================================================
   2. LOADING SCREEN SEQUENCE
   ========================================================================== */
function startLoaderSequence() {
    const loader = document.getElementById('loader');
    const loaderPercent = document.getElementById('loaderPercent');
    const loaderBar = document.getElementById('loaderBar');
    const terminalBody = document.getElementById('loaderTerminalBody');

    if (!loader || !loaderPercent || !loaderBar) return;

    const logLines = [
        { text: "[OK] Initializing cryptographic sub-systems...", delay: 200, color: "text-green" },
        { text: "[OK] Allocating security sandbox modules...", delay: 500, color: "text-green" },
        { text: "[INFO] Handshaking with Bengaluru main router node...", delay: 800, color: "text-blue" },
        { text: "[OK] Interface eth0 active. IP: 192.168.1.45", delay: 1100, color: "text-green" },
        { text: "[OK] Ports verified (HTTP/HTTPS/SSH): Monitored", delay: 1400, color: "text-green" },
        { text: "[INFO] Parsing certifications (Deloitte, CCNA)...", delay: 1700, color: "text-purple" },
        { text: "[INFO] Preparing UI widgets & visual payloads...", delay: 2000, color: "text-blue" },
        { text: "[OK] Security Status: ONLINE & ACTIVE", delay: 2300, color: "text-green" }
    ];

    let progress = 0;
    const duration = 2500; // total duration
    const intervalTime = 30;
    const increment = 100 / (duration / intervalTime);

    // Print logs at intervals
    logLines.forEach(line => {
        setTimeout(() => {
            const p = document.createElement('p');
            p.className = `term-line ${line.color}`;
            p.innerText = line.text;
            terminalBody.appendChild(p);
            terminalBody.scrollTop = terminalBody.scrollHeight;
        }, line.delay);
    });

    // Animate loading bar percent
    const progressInterval = setInterval(() => {
        progress += increment;
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            
            // Finalize boot
            setTimeout(() => {
                // Initialize 3D THREEJS Canvas
                if (typeof init3D === 'function') {
                    init3D();
                }
                
                // Fade loader screen out
                gsap.to(loader, {
                    opacity: 0,
                    y: -50,
                    duration: 0.6,
                    ease: "power2.inOut",
                    onComplete: () => {
                        loader.style.display = 'none';
                        // Start Hero dynamic components
                        startHeroScripts();
                    }
                });
            }, 300);
        }
        loaderPercent.innerText = `${Math.floor(progress)}%`;
        loaderBar.style.width = `${progress}%`;
    }, intervalTime);
}

/* ==========================================================================
   HERO SCRIPTS (Typing & Scrolling Logs)
   ========================================================================== */
function startHeroScripts() {
    // Start typing carousel
    initTypingCarousel();

    // Start live log monitor in Hero
    initHeroLiveLogs();
}

function initTypingCarousel() {
    const textElement = document.getElementById('typingText');
    if (!textElement) return;

    const roles = [
        "SOC Analyst L1 Aspirant",
        "Cyber Security Analyst Fresher",
        "Network Security Enthusiast",
        "SIEM and Wireshark Learner"
    ];

    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function type() {
        const currentRole = roles[wordIdx];
        
        if (isDeleting) {
            textElement.innerText = currentRole.substring(0, charIdx - 1);
            charIdx--;
            typingSpeed = 40;
        } else {
            textElement.innerText = currentRole.substring(0, charIdx + 1);
            charIdx++;
            typingSpeed = 80;
        }

        // Wait before deleting or typing next
        if (!isDeleting && charIdx === currentRole.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at end of word
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % roles.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

function initHeroLiveLogs() {
    const logsContainer = document.getElementById('heroTerminalLogs');
    if (!logsContainer) return;

    const phrases = [
        { text: "sys_status: secure. Monitored interface: eth0.", type: "system" },
        { text: "wireshark: listening for packets on port UDP/53 (DNS)...", type: "info" },
        { text: "dns_resolver: packets analyzed. TTL value: 64.", type: "info" },
        { text: "splunk_alert: search head query processed. 0 matches.", type: "system" },
        { text: "warning: minor anomaly in port scan attempt detected.", type: "warning" },
        { text: "firewall_status: dropped incoming TCP connect to port 23.", type: "success" },
        { text: "packet_tracer: verified dynamic routing table sync (OSPF).", type: "success" },
        { text: "incident_response: playbook active. Host secured.", type: "success" },
        { text: "active_monitoring: CPU load 8%. free_mem: 12.4GB.", type: "system" }
    ];

    function addLogLine() {
        const phrase = phrases[Math.floor(Math.random() * phrases.length)];
        const line = document.createElement('p');
        line.className = "term-line";
        
        // Timestamp
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
        
        let prefix = `<span class='text-mute'>[${timeStr}]</span> `;
        let bodyClass = "";

        if (phrase.type === "system") {
            prefix += "<span class='text-blue'>[SYS]</span> ";
            bodyClass = "text-blue";
        } else if (phrase.type === "warning") {
            prefix += "<span class='text-red'>[WARN]</span> ";
            bodyClass = "text-red";
        } else if (phrase.type === "success") {
            prefix += "<span class='text-green'>[SEC]</span> ";
            bodyClass = "text-green";
        } else {
            prefix += "<span class='text-purple'>[INFO]</span> ";
            bodyClass = "text-purple";
        }

        line.innerHTML = `${prefix}${phrase.text}`;
        logsContainer.appendChild(line);

        // Keep maximum 15 logs on terminal screen
        if (logsContainer.children.length > 15) {
            logsContainer.removeChild(logsContainer.firstChild);
        }

        // Scroll to bottom
        logsContainer.scrollTop = logsContainer.scrollHeight;

        // Queue next log line randomly
        setTimeout(addLogLine, Math.random() * 2000 + 1000);
    }

    // Populate initial few lines
    for (let i = 0; i < 4; i++) {
        setTimeout(addLogLine, i * 300);
    }
}

/* ==========================================================================
   3. NAVIGATION & MOBILE HAMBURGER
   ========================================================================== */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');

    if (!navbar || !menuToggle || !navLinks) return;

    // Sticky nav on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Active link tracking
        let currentSection = "";
        const sections = document.querySelectorAll('section');
        
        sections.forEach(sec => {
            const secTop = sec.offsetTop - 120;
            const secHeight = sec.clientHeight;
            if (window.pageYOffset >= secTop && window.pageYOffset < secTop + secHeight) {
                currentSection = sec.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile Hamburger Toggle
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking link
    links.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

/* ==========================================================================
   4. INTERSECTION OBSERVER FOR SKILL BARS
   ========================================================================== */
function initSkillBarsObserver() {
    const progressBars = document.querySelectorAll('.skill-progress');
    
    if (progressBars.length === 0) return;

    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const widthValue = bar.getAttribute('style').match(/--width:\s*([^;]+)/)[1];
                bar.style.width = widthValue;
                observer.unobserve(bar); // Only animate once
            }
        });
    }, observerOptions);

    progressBars.forEach(bar => {
        // Set initial width to 0
        bar.style.width = '0%';
        observer.observe(bar);
    });
}

/* ==========================================================================
   5. WIRESHARK SIMULATION ROW FEEDER
   ========================================================================== */
function initWiresharkSimulation() {
    const logsContainer = document.getElementById('wiresharkRows');
    const packet = document.getElementById('packetParticle');
    if (!logsContainer || !packet) return;

    const mockPackets = [
        { src: "192.168.1.45", dest: "8.8.8.8", proto: "DNS", info: "Standard query 0x12a3 A google.com", class: "dns" },
        { src: "8.8.8.8", dest: "192.168.1.45", proto: "DNS", info: "Standard query response 0x12a3 A google.com 142.250.190.46", class: "dns" },
        { src: "192.168.1.45", dest: "142.250.190.46", proto: "HTTP", info: "GET /index.html HTTP/1.1", class: "http" },
        { src: "142.250.190.46", dest: "192.168.1.45", proto: "HTTP", info: "HTTP/1.1 200 OK (text/html)", class: "http" },
        { src: "192.168.1.45", dest: "10.0.0.1", proto: "ICMP", info: "Echo (ping) request id=0x0001, seq=1, ttl=64", class: "icmp" },
        { src: "10.0.0.1", dest: "192.168.1.45", proto: "ICMP", info: "Echo (ping) reply id=0x0001, seq=1, ttl=54", class: "icmp" },
        { src: "203.0.113.8", dest: "192.168.1.45", proto: "TCP", info: "SYN packets payload scan at port: 23 [ALERT]", class: "malicious" },
        { src: "192.168.1.45", dest: "203.0.113.8", proto: "TCP", info: "RST, ACK (Connection Refused)", class: "malicious" }
    ];

    let logCounter = 100;
    
    function addPacketRow() {
        logCounter++;
        const pData = mockPackets[Math.floor(Math.random() * mockPackets.length)];
        
        const row = document.createElement('div');
        row.className = `stream-row ${pData.class}`;
        row.innerHTML = `
            <span>${logCounter}</span>
            <span>${pData.src}</span>
            <span>${pData.dest}</span>
            <span>${pData.proto}</span>
            <span>${pData.info}</span>
        `;
        
        logsContainer.appendChild(row);
        
        // Remove old rows
        if (logsContainer.children.length > 5) {
            logsContainer.removeChild(logsContainer.firstChild);
        }
        
        // Sync particle animation label with protocol
        packet.innerText = pData.proto;
        if (pData.class === "malicious") {
            packet.style.background = "var(--cyber-red)";
            packet.style.boxShadow = "0 0 10px var(--cyber-red)";
        } else if (pData.class === "http") {
            packet.style.background = "var(--neon-green)";
            packet.style.boxShadow = "0 0 10px var(--neon-green)";
        } else if (pData.class === "dns") {
            packet.style.background = "var(--electric-blue)";
            packet.style.boxShadow = "0 0 10px var(--electric-blue)";
        } else {
            packet.style.background = "var(--neon-purple)";
            packet.style.boxShadow = "0 0 10px var(--neon-purple)";
        }
    }

    // Interval to load rows
    setInterval(addPacketRow, 4000); // Syncs with 4s CSS flow animation loop
    addPacketRow(); // initial load
    
    // View project details click simulation
    const detailsBtn = document.getElementById('openProjectDetails');
    detailsBtn.addEventListener('click', () => {
        alert("Wireshark Case Study Loaded:\n- Analyzed 542 packets\n- Found DNS latency anomalies (Gateway timeout response)\n- Logged security probe scan attempt from external IP\n- Successfully optimized packet routing TTL configs");
    });
}

/* ==========================================================================
   6. FLOATING SOC TERMINAL CONSOLE
   ========================================================================== */
function initFloatingTerminal() {
    const widget = document.getElementById('floatingWidget');
    const header = document.getElementById('widgetHeader');
    const body = document.getElementById('widgetBody');
    const minimizeBtn = document.getElementById('widgetMinimize');
    const input = document.getElementById('widgetInput');

    if (!widget || !header || !minimizeBtn || !input || !body) return;

    // Minimize toggle
    minimizeBtn.addEventListener('click', () => {
        widget.classList.toggle('minimized');
        if (widget.classList.contains('minimized')) {
            minimizeBtn.innerHTML = "&plus;";
        } else {
            minimizeBtn.innerHTML = "&minus;";
        }
    });

    // Make widget header toggle minimized too for convenience
    header.addEventListener('click', (e) => {
        if (e.target !== minimizeBtn) {
            widget.classList.toggle('minimized');
            if (widget.classList.contains('minimized')) {
                minimizeBtn.innerHTML = "&plus;";
            } else {
                minimizeBtn.innerHTML = "&minus;";
            }
        }
    });

    // Input command listener
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = input.value.trim().toLowerCase();
            input.value = '';
            
            // Print command line
            const userLine = document.createElement('div');
            userLine.className = "widget-log-line";
            userLine.innerHTML = `<span class="widget-time">[${getCurrentTime()}]</span> <span class="widget-prompt">&gt;</span> ${command}`;
            body.insertBefore(userLine, input.parentNode);

            // Process command
            processCommand(command, body, input);
            
            // Scroll bottom
            body.scrollTop = body.scrollHeight;
        }
    });
}

function processCommand(cmd, body, inputNode) {
    const responseLine = document.createElement('div');
    responseLine.className = "widget-log-line";
    
    let responseText = "";

    switch(cmd) {
        case 'help':
            responseText = "Available commands:<br>- <span class='text-blue'>status</span>: Check system status<br>- <span class='text-green'>ping</span>: Test network latency<br>- <span class='text-purple'>decrypt</span>: Decrypt secure key<br>- <span class='text-red'>clear</span>: Clear log history";
            break;
        case 'status':
            responseText = "NODE: shreyansh-portfolio<br>STATUS: <span class='text-green'>SECURE</span><br>LOC: Bengaluru, India<br>MCA: 2025 Graduate<br>CCNA: Active Lab configs";
            break;
        case 'ping':
            responseText = "PING 8.8.8.8 (8.8.8.8): 56 data bytes<br>64 bytes from 8.8.8.8: seq=0 ttl=118 time=12.4 ms<br>64 bytes from 8.8.8.8: seq=1 ttl=118 time=11.8 ms<br><span class='text-green'>Ping check complete. Latency stable.</span>";
            break;
        case 'decrypt':
            responseText = "Decrypting secure assets...<br><span class='text-green'>Access Granted. Role: SOC Analyst L1 Candidate. Ready for deploy.</span>";
            break;
        case 'clear':
            // Clear all log lines except input wrapper
            const lines = body.querySelectorAll('.widget-log-line');
            lines.forEach(line => line.remove());
            return;
        case '':
            return;
        default:
            responseText = `sh: command not found: ${cmd}. Type 'help' for options.`;
    }

    responseLine.innerHTML = `<span class="widget-time">[${getCurrentTime()}]</span> ${responseText}`;
    body.insertBefore(responseLine, inputNode.parentNode);
}

function getCurrentTime() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
}

/* ==========================================================================
   7. WEB3FORMS CONTACT FORM DELIVERY
   GitHub Pages only hosts static files, so this client-side API submits the
   contact form to Web3Forms and delivers it to Shreyansh's inbox.
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const statusMsg = document.getElementById('formStatus');
    const submitBtn = document.getElementById('contactSubmitBtn');
    const accessKeyInput = document.getElementById('web3formsAccessKey');

    if (!form || !statusMsg || !submitBtn || !accessKeyInput) return;

    const originalButtonHTML = submitBtn.innerHTML;
    const setStatus = (message, type) => {
        statusMsg.className = `form-status-msg ${type}`;
        statusMsg.textContent = message;
    };

    const setSubmitting = (isSubmitting) => {
        submitBtn.disabled = isSubmitting;
        submitBtn.setAttribute('aria-busy', String(isSubmitting));
        submitBtn.innerHTML = isSubmitting
            ? '<i data-lucide="loader-circle"></i> Sending Message...'
            : originalButtonHTML;
        if (window.lucide) lucide.createIcons();
    };

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        statusMsg.textContent = '';

        const accessKey = accessKeyInput.value.trim();
        if (!accessKey || accessKey === 'PASTE_YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
            setStatus('Email service is not activated yet. Add your Web3Forms Access Key in index.html, then publish again.', 'text-red');
            return;
        }

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        setSubmitting(true);
        setStatus('Encrypting and sending your secure message...', 'text-blue');

        try {
            const formData = new FormData(form);
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(Object.fromEntries(formData))
            });

            const result = await response.json();

            if (response.ok && result.success) {
                form.reset();
                // The reset restores the form's original access-key value in the HTML.
                setStatus('Message delivered successfully. Shreyansh will get back to you soon.', 'text-green');
            } else {
                const errorMessage = result.message || 'The message could not be delivered. Please try again.';
                setStatus(errorMessage, 'text-red');
            }
        } catch (error) {
            setStatus('Network error. Please check your connection and try again.', 'text-red');
        } finally {
            setSubmitting(false);
        }
    });
}

/* ==========================================================================
   8. PENTEST LAB EXPLOIT SIMULATOR
   ========================================================================== */
function initPentestSimulator() {
    const vulnSelect = document.getElementById('vulnSelect');
    const payloadInput = document.getElementById('payloadInput');
    const runExploitBtn = document.getElementById('runExploitBtn');
    const exploitStatus = document.getElementById('exploitStatus');
    const exploitConsoleBody = document.getElementById('exploitConsoleBody');

    if (!vulnSelect || !payloadInput || !runExploitBtn || !exploitStatus || !exploitConsoleBody) return;

    // Exploit payloads dictionary
    const payloads = {
        sqli: "' UNION SELECT username, password FROM users --",
        xss: "<script>alert('XSS_Session_Stolen')</script>",
        ssrf: "http://169.254.169.254/latest/meta-data/"
    };

    // Change payload when select changes
    vulnSelect.addEventListener('change', () => {
        const val = vulnSelect.value;
        payloadInput.value = payloads[val] || '';
    });

    // Run exploit execution sequence
    runExploitBtn.addEventListener('click', () => {
        const targetVuln = vulnSelect.value;
        const currentPayload = payloadInput.value;

        // Reset and start scanning state
        exploitConsoleBody.innerHTML = '';
        exploitStatus.textContent = 'RUNNING';
        exploitStatus.style.borderColor = 'var(--cyber-red)';
        exploitStatus.style.color = 'var(--cyber-red)';
        runExploitBtn.disabled = true;
        vulnSelect.disabled = true;

        const printLine = (text, type = 'info') => {
            const line = document.createElement('p');
            line.className = 'term-line';
            
            const now = new Date();
            const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
            let prefix = `<span class='text-mute'>[${timeStr}]</span> `;

            if (type === 'success') {
                prefix += "<span class='text-green'>[SUCCESS]</span> ";
                line.style.color = 'var(--neon-green)';
            } else if (type === 'warn') {
                prefix += "<span class='text-red'>[WARN]</span> ";
                line.style.color = 'var(--cyber-red)';
            } else {
                prefix += "<span class='text-blue'>[INFO]</span> ";
                line.style.color = 'var(--electric-blue)';
            }

            line.innerHTML = `${prefix}${text}`;
            exploitConsoleBody.appendChild(line);
            exploitConsoleBody.scrollTop = exploitConsoleBody.scrollHeight;
        };

        // Simulated sequential execution
        setTimeout(() => {
            printLine(`Target selected: http://dvwa.local/vulnerabilities/${targetVuln}/`, 'info');
        }, 300);

        setTimeout(() => {
            printLine("Executing reconnaissance phase...", 'info');
        }, 1000);

        setTimeout(() => {
            printLine("Host discovery: 1 active host. Port scanning: Port 80 (HTTP) [OPEN].", 'info');
        }, 2000);

        setTimeout(() => {
            printLine(`Injecting exploit payload: ${currentPayload}`, 'info');
        }, 3200);

        setTimeout(() => {
            printLine("Burp Suite Intercept: Modifying request parameters...", 'info');
        }, 4400);

        setTimeout(() => {
            if (targetVuln === 'sqli') {
                printLine("SQL query executed: SELECT first_name, last_name FROM users WHERE user_id = '' UNION SELECT username, password FROM users --';", 'info');
                setTimeout(() => {
                    printLine("Vulnerability successfully exploited! Password hashes dumped:", 'success');
                    printLine("admin : 5f4dcc3b5aa765d61d8327deb882cf99 (md5: password)", 'success');
                    printLine("gordonb : 8e6014b8841029c7b9492160d5b27e8d (md5: abc)", 'success');
                    finalizeExploit();
                }, 1000);
            } else if (targetVuln === 'xss') {
                printLine("XSS Payload loaded into application parameter.", 'info');
                setTimeout(() => {
                    printLine("Stored Cross-Site Scripting attack executed!", 'success');
                    printLine("Session cookie hijacked successfully: PHPSESSID=3b92ea98c4391ab64", 'success');
                    finalizeExploit();
                }, 1000);
            } else if (targetVuln === 'ssrf') {
                printLine("Making request to internal AWS server Metadata endpoint...", 'info');
                setTimeout(() => {
                    printLine("Vulnerability successfully exploited! Discovered AWS Role credential mappings:", 'success');
                    printLine("AWS_ACCESS_KEY_ID: ASIAIOSFODNN7EXAMPLE", 'success');
                    printLine("AWS_SECRET_ACCESS_KEY: wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY", 'success');
                    finalizeExploit();
                }, 1000);
            }
        }, 5600);

        function finalizeExploit() {
            exploitStatus.textContent = 'DONE';
            exploitStatus.style.borderColor = 'var(--neon-green)';
            exploitStatus.style.color = 'var(--neon-green)';
            runExploitBtn.disabled = false;
            vulnSelect.disabled = false;
        }
    });

    // View Details Click Alert
    const openPentestDetails = document.getElementById('openPentestDetails');
    if (openPentestDetails) {
        openPentestDetails.addEventListener('click', () => {
            alert("Web Application Penetration Testing Lab Details:\n- Kali Linux VM & DVWA container hosting environment.\n- Conducted Nmap scanning: host mapping, service detection, OS enumeration.\n- Utilized Burp Suite proxy for request manipulation, repeater tests, and intruder fuzzing.\n- Explored SQLi query manipulation, stored XSS script injection, CSRF forgery, and metadata server request routing.");
        });
    }
}

/* ==========================================================================
   9. AWS ACCESS & NETWORK POLICY VISUALIZER
   ========================================================================== */
function initAWSSimulator() {
    const s3PolicyToggle = document.getElementById('s3PolicyToggle');
    const sgPolicyToggle = document.getElementById('sgPolicyToggle');
    const iamPolicyToggle = document.getElementById('iamPolicyToggle');
    
    const s3ToggleText = document.getElementById('s3ToggleText');
    const sgToggleText = document.getElementById('sgToggleText');
    const iamToggleText = document.getElementById('iamToggleText');

    const diagramAttacker = document.getElementById('diagramAttacker');
    const diagramFlow = document.getElementById('diagramFlow');
    const ec2ResourceNode = document.getElementById('ec2ResourceNode');
    const s3ResourceNode = document.getElementById('s3ResourceNode');

    const awsOverallStatusCard = document.getElementById('awsOverallStatusCard');
    const awsOverallStatusText = document.getElementById('awsOverallStatusText');

    if (!s3PolicyToggle || !sgPolicyToggle || !iamPolicyToggle || !s3ToggleText || !sgToggleText || !iamToggleText ||
        !diagramAttacker || !diagramFlow || !ec2ResourceNode || !s3ResourceNode || !awsOverallStatusCard || !awsOverallStatusText) return;

    function updateAWSDiagram() {
        const isS3Secure = s3PolicyToggle.checked;
        const isSGSecure = sgPolicyToggle.checked;
        const isIAMSecure = iamPolicyToggle.checked;

        // 1. Update status text labels for toggles
        if (isS3Secure) {
            s3ToggleText.textContent = "BLOCK PUBLIC";
            s3ToggleText.className = "toggle-status-txt text-green";
            s3ResourceNode.className = "vpc-resource-item secure";
        } else {
            s3ToggleText.textContent = "PUBLIC ACCESS";
            s3ToggleText.className = "toggle-status-txt text-red";
            s3ResourceNode.className = "vpc-resource-item vulnerable";
        }

        if (isSGSecure) {
            sgToggleText.textContent = "RESTRICTED SSH";
            sgToggleText.className = "toggle-status-txt text-green";
            ec2ResourceNode.className = "vpc-resource-item secure";
        } else {
            sgToggleText.textContent = "OPEN PORT 22";
            sgToggleText.className = "toggle-status-txt text-red";
            ec2ResourceNode.className = "vpc-resource-item vulnerable";
        }

        if (isIAMSecure) {
            iamToggleText.textContent = "LEAST PRIVILEGE";
            iamToggleText.className = "toggle-status-txt text-green";
        } else {
            iamToggleText.textContent = "ADMIN FULL ACCESS";
            iamToggleText.className = "toggle-status-txt text-red";
        }

        // 2. Count active vulnerabilities
        let secureCount = 0;
        if (isS3Secure) secureCount++;
        if (isSGSecure) secureCount++;
        if (isIAMSecure) secureCount++;

        // 3. Update diagram state and flow animation based on vulnerabilities
        const iconEl = awsOverallStatusCard.querySelector('i');
        if (secureCount === 3) {
            // Fully Secure
            awsOverallStatusCard.className = "aws-overall-security-card secure";
            awsOverallStatusText.textContent = "INFRASTRUCTURE STATUS: SECURE";
            if (iconEl) iconEl.setAttribute('data-lucide', 'shield-check');
            
            diagramAttacker.className = "diagram-attacker-node node-disabled";
            diagramFlow.className = "diagram-arrow-flow";
        } else if (secureCount === 2) {
            // Warning State (1 vulnerability)
            awsOverallStatusCard.className = "aws-overall-security-card warning";
            awsOverallStatusText.textContent = "INFRASTRUCTURE STATUS: DEVIATION / WARNING";
            if (iconEl) iconEl.setAttribute('data-lucide', 'shield-alert');
            
            diagramAttacker.className = "diagram-attacker-node node-active";
            diagramFlow.className = "diagram-arrow-flow";
        } else {
            // Compromised State (2+ vulnerabilities)
            awsOverallStatusCard.className = "aws-overall-security-card compromised";
            awsOverallStatusText.textContent = "INFRASTRUCTURE STATUS: COMPROMISED / EXPOSED";
            if (iconEl) iconEl.setAttribute('data-lucide', 'shield-off');
            
            diagramAttacker.className = "diagram-attacker-node node-active";
            diagramFlow.className = "diagram-arrow-flow flow-compromised";
        }

        if (window.lucide) {
            lucide.createIcons();
        }
    }

    // Attach click listeners to toggles
    s3PolicyToggle.addEventListener('change', updateAWSDiagram);
    sgPolicyToggle.addEventListener('change', updateAWSDiagram);
    iamPolicyToggle.addEventListener('change', updateAWSDiagram);

    // Initial setup run
    updateAWSDiagram();

    // View Details Click Alert
    const openAWSDetails = document.getElementById('openAWSDetails');
    if (openAWSDetails) {
        openAWSDetails.addEventListener('click', () => {
            alert("AWS Security Fundamentals Lab Details:\n- Configuration of AWS IAM groups, policy mappings, roles, and MFA.\n- Hardening of Amazon EC2 instance nodes via security groups and subnetting.\n- Applied Private S3 storage buckets with strict bucket policies and Public Access Blocks.\n- Evaluated security rules matching the AWS Shared Responsibility Model.");
        });
    }
}

