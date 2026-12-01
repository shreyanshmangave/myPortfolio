/**
 * PORTFOLIO CONTROLLER - APP.JS
 * Controls initialization, ambient cursor glow, typing carousel, live telemetry logs,
 * navigation, skill category filters, interactive lab simulations, project modal,
 * inline resume preview, floating SOC console, and Web3Forms contact submission.
 */

document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) {
        lucide.createIcons();
    }

    initCustomCursor();
    startLoaderSequence();
    initNavigation();
    initSkillFilters();
    initProjectModal();
    initWiresharkSimulation();
    initPentestSimulator();
    initAWSSimulator();
    initResumePreview();
    initFloatingTerminal();
    initContactForm();
});

function escapeHTML(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/* ==========================================================================
   1. AMBIENT CURSOR GLOW
   ========================================================================== */
function initCustomCursor() {
    const glow = document.getElementById('customCursorGlow');
    if (!glow || window.matchMedia('(pointer: coarse)').matches) return;

    document.addEventListener('mousemove', (e) => {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
    });

    const hoverElements = document.querySelectorAll(
        'a, button, input, textarea, select, .tool-icon-box, .cyber-badge, .widget-minimize, .nav-logo'
    );

    hoverElements.forEach((el) => {
        el.addEventListener('mouseenter', () => glow.classList.add('hover'));
        el.addEventListener('mouseleave', () => glow.classList.remove('hover'));
    });
}

/* ==========================================================================
   2. FAST LOADING SEQUENCE
   ========================================================================== */
function startLoaderSequence() {
    const loader = document.getElementById('loader');
    const loaderPercent = document.getElementById('loaderPercent');
    const loaderBar = document.getElementById('loaderBar');
    const terminalBody = document.getElementById('loaderTerminalBody');

    if (!loader || !loaderPercent || !loaderBar) {
        if (typeof init3D === 'function') init3D();
        startHeroScripts();
        return;
    }

    const logLines = [
        { text: '[OK] Verified credentials: CEH, CPENT, CCNA, AWS...', delay: 120, color: 'text-green' },
        { text: '[INFO] Node: Pune, Maharashtra | ITIL & SOC Telemetry Ready', delay: 300, color: 'text-purple' },
        { text: '[OK] Security Status: ONLINE', delay: 480, color: 'text-green' }
    ];

    let progress = 0;
    const duration = 600;
    const intervalTime = 25;
    const increment = 100 / (duration / intervalTime);

    logLines.forEach((line) => {
        setTimeout(() => {
            if (!terminalBody) return;
            const p = document.createElement('p');
            p.className = `term-line ${line.color}`;
            p.textContent = line.text;
            terminalBody.appendChild(p);
            terminalBody.scrollTop = terminalBody.scrollHeight;
        }, line.delay);
    });

    const progressInterval = setInterval(() => {
        progress += increment;
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);

            setTimeout(() => {
                if (typeof init3D === 'function') {
                    try {
                        init3D();
                    } catch (err) {
                        // Graceful fallback if WebGL is unavailable
                    }
                }

                const finishBoot = () => {
                    loader.style.display = 'none';
                    startHeroScripts();
                };

                if (window.gsap) {
                    gsap.to(loader, {
                        opacity: 0,
                        y: -30,
                        duration: 0.35,
                        ease: 'power2.inOut',
                        onComplete: finishBoot
                    });
                } else {
                    finishBoot();
                }
            }, 120);
        }
        loaderPercent.textContent = `${Math.floor(progress)}%`;
        loaderBar.style.width = `${progress}%`;
    }, intervalTime);
}

/* ==========================================================================
   3. HERO SCRIPTS (Typing Carousel & Live SOC Telemetry Logs)
   ========================================================================== */
function startHeroScripts() {
    initTypingCarousel();
    initHeroLiveLogs();
}

function initTypingCarousel() {
    const textElement = document.getElementById('typingText');
    if (!textElement) return;

    const roles = [
        'SOC Analyst L1',
        'Cybersecurity Analyst',
        'Security Operations Analyst',
        'Information Security Analyst'
    ];

    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function type() {
        const currentRole = roles[wordIdx];
        let delay = isDeleting ? 40 : 75;

        if (isDeleting) {
            textElement.textContent = currentRole.substring(0, charIdx - 1);
            charIdx--;
        } else {
            textElement.textContent = currentRole.substring(0, charIdx + 1);
            charIdx++;
        }

        if (!isDeleting && charIdx === currentRole.length) {
            isDeleting = true;
            delay = 1600;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            wordIdx = (wordIdx + 1) % roles.length;
            delay = 400;
        }

        setTimeout(type, delay);
    }

    type();
}

function initHeroLiveLogs() {
    const logsContainer = document.getElementById('heroTerminalLogs');
    if (!logsContainer) return;

    const phrases = [
        { text: 'node_status: online | location: Pune, Maharashtra (24x7 ready).', type: 'system' },
        { text: 'wireshark: capturing packets with DNS, HTTP, and ICMP filters.', type: 'info' },
        { text: 'dns_monitor: isolated DNS resolution latency on gateway interface.', type: 'info' },
        { text: 'splunk_siem: monitoring Windows security & access control events.', type: 'system' },
        { text: 'nmap_scan: port discovery & service check completed on DVWA lab.', type: 'warning' },
        { text: 'aws_iam: least-privilege role verified | S3 public access blocked.', type: 'success' },
        { text: 'itil_desk: incident ticket triaged, documented & resolved within SLA.', type: 'success' },
        { text: 'endpoint_sec: antivirus & firewall baseline active on Windows host.', type: 'success' }
    ];

    let index = 0;

    function addLogLine() {
        const phrase = phrases[index % phrases.length];
        index++;

        const line = document.createElement('p');
        line.className = 'term-line';
        const timeStr = getCurrentTime();

        let badge = "<span class='text-purple'>[INFO]</span> ";
        if (phrase.type === 'system') badge = "<span class='text-blue'>[SYS]</span> ";
        if (phrase.type === 'warning') badge = "<span class='text-red'>[SCAN]</span> ";
        if (phrase.type === 'success') badge = "<span class='text-green'>[SEC]</span> ";

        line.innerHTML = `<span class='text-mute'>[${timeStr}]</span> ${badge}${escapeHTML(phrase.text)}`;
        logsContainer.appendChild(line);

        if (logsContainer.children.length > 14) {
            logsContainer.removeChild(logsContainer.firstChild);
        }

        logsContainer.scrollTop = logsContainer.scrollHeight;
        setTimeout(addLogLine, 2200);
    }

    for (let i = 0; i < 4; i++) {
        setTimeout(addLogLine, i * 250);
    }
}

/* ==========================================================================
   4. NAVIGATION & MOBILE HAMBURGER
   ========================================================================== */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');
    const navAnchors = document.querySelectorAll('.nav-link, .nav-cta-btn');

    if (!navbar || !menuToggle || !navLinks) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        let currentSection = '';
        const sections = document.querySelectorAll('main section[id]');

        sections.forEach((sec) => {
            const secTop = sec.offsetTop - 140;
            const secHeight = sec.offsetHeight;
            if (window.pageYOffset >= secTop && window.pageYOffset < secTop + secHeight) {
                currentSection = sec.getAttribute('id');
            }
        });

        links.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    const closeMenu = () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navAnchors.forEach((link) => {
        link.addEventListener('click', closeMenu);
    });
}

/* ==========================================================================
   5. SKILL CATEGORY FILTER
   ========================================================================== */
function initSkillFilters() {
    const filterButtons = document.querySelectorAll('.skill-filter-btn');
    const skillCards = document.querySelectorAll('.skill-category-card');

    if (filterButtons.length === 0 || skillCards.length === 0) return;

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            filterButtons.forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            skillCards.forEach((card) => {
                const match = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('is-hidden', !match);
            });
        });
    });
}

/* ==========================================================================
   6. PROJECT DETAILS MODAL
   ========================================================================== */
let openModalFn = null;

function initProjectModal() {
    const modal = document.getElementById('projectModal');
    const modalTag = document.getElementById('modalTag');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const closeBtn = document.getElementById('modalCloseBtn');

    if (!modal || !modalTag || !modalTitle || !modalBody || !closeBtn) return;

    const closeModal = () => {
        modal.hidden = true;
        document.body.style.overflow = '';
    };

    openModalFn = ({ tag, title, summary, bullets }) => {
        modalTag.textContent = tag;
        modalTitle.textContent = title;
        const listItems = bullets.map((b) => `<li>${escapeHTML(b)}</li>`).join('');
        modalBody.innerHTML = `
            <p>${escapeHTML(summary)}</p>
            <h4>Key Activities &amp; Findings</h4>
            <ul>${listItems}</ul>
        `;
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        if (window.lucide) lucide.createIcons();
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
}

/* ==========================================================================
   7. WIRESHARK SIMULATION ROW FEEDER
   ========================================================================== */
function initWiresharkSimulation() {
    const logsContainer = document.getElementById('wiresharkRows');
    const packet = document.getElementById('packetParticle');
    if (!logsContainer || !packet) return;

    const mockPackets = [
        { src: '192.168.1.45', dest: '8.8.8.8', proto: 'DNS', info: 'Standard query 0x12a3 A portal.local', class: 'dns' },
        { src: '8.8.8.8', dest: '192.168.1.45', proto: 'DNS', info: 'Server failure / DNS resolution anomaly', class: 'malicious' },
        { src: '192.168.1.45', dest: '142.250.190.46', proto: 'HTTP', info: 'GET /index.html HTTP/1.1', class: 'http' },
        { src: '142.250.190.46', dest: '192.168.1.45', proto: 'HTTP', info: 'HTTP/1.1 200 OK (text/html)', class: 'http' },
        { src: '192.168.1.45', dest: '10.0.0.1', proto: 'ICMP', info: 'Echo (ping) request id=0x0001, seq=1, ttl=64', class: 'icmp' },
        { src: '10.0.0.1', dest: '192.168.1.45', proto: 'ICMP', info: 'Echo (ping) reply id=0x0001, seq=1, ttl=54', class: 'icmp' }
    ];

    let logCounter = 100;
    let packetIndex = 0;

    function addPacketRow() {
        logCounter++;
        const pData = mockPackets[packetIndex % mockPackets.length];
        packetIndex++;

        const row = document.createElement('div');
        row.className = `stream-row ${pData.class}`;
        row.innerHTML = `
            <span>${logCounter}</span>
            <span>${escapeHTML(pData.src)}</span>
            <span>${escapeHTML(pData.dest)}</span>
            <span>${escapeHTML(pData.proto)}</span>
            <span>${escapeHTML(pData.info)}</span>
        `;

        logsContainer.appendChild(row);

        if (logsContainer.children.length > 5) {
            logsContainer.removeChild(logsContainer.firstChild);
        }

        packet.textContent = pData.proto;
        if (pData.class === 'malicious') {
            packet.style.background = 'var(--cyber-red)';
            packet.style.boxShadow = '0 0 10px var(--cyber-red)';
        } else if (pData.class === 'http') {
            packet.style.background = 'var(--neon-green)';
            packet.style.boxShadow = '0 0 10px var(--neon-green)';
        } else if (pData.class === 'dns') {
            packet.style.background = 'var(--electric-blue)';
            packet.style.boxShadow = '0 0 10px var(--electric-blue)';
        } else {
            packet.style.background = 'var(--neon-purple)';
            packet.style.boxShadow = '0 0 10px var(--neon-purple)';
        }
    }

    setInterval(addPacketRow, 4000);
    addPacketRow();

    const detailsBtn = document.getElementById('openProjectDetails');
    if (detailsBtn) {
        detailsBtn.addEventListener('click', () => {
            if (!openModalFn) return;
            openModalFn({
                tag: 'NETWORK ANALYSIS PROJECT',
                title: 'Network Traffic Monitoring using Wireshark',
                summary:
                    'Hands-on packet capture and protocol inspection project using Wireshark to monitor live network traffic and diagnose connectivity failures.',
                bullets: [
                    'Captured live network packets on local interfaces to inspect real-time traffic behavior.',
                    'Applied Wireshark display filters for DNS, HTTP, and ICMP protocols to isolate relevant streams.',
                    'Identified DNS resolution failures and connectivity anomalies through packet-level analysis.',
                    'Evaluated source/destination IP conversations, response codes, and ICMP reachability.'
                ]
            });
        });
    }
}

/* ==========================================================================
   8. WEB APP PENTEST LAB SIMULATOR
   ========================================================================== */
function initPentestSimulator() {
    const vulnSelect = document.getElementById('vulnSelect');
    const payloadInput = document.getElementById('payloadInput');
    const runExploitBtn = document.getElementById('runExploitBtn');
    const exploitStatus = document.getElementById('exploitStatus');
    const exploitConsoleBody = document.getElementById('exploitConsoleBody');

    if (!vulnSelect || !payloadInput || !runExploitBtn || !exploitStatus || !exploitConsoleBody) return;

    const payloads = {
        sqli: "' UNION SELECT username, password FROM users --",
        xss: "<script>alert('XSS_Test')</script>",
        csrf: '<form action="http://dvwa.local/vulnerabilities/csrf/" method="GET">',
        ssrf: 'http://127.0.0.1:8080/internal-status'
    };

    vulnSelect.addEventListener('change', () => {
        payloadInput.value = payloads[vulnSelect.value] || '';
    });

    runExploitBtn.addEventListener('click', () => {
        const targetVuln = vulnSelect.value;
        const currentPayload = payloadInput.value;

        exploitConsoleBody.innerHTML = '';
        exploitStatus.textContent = 'RUNNING';
        exploitStatus.style.borderColor = 'var(--cyber-red)';
        exploitStatus.style.color = 'var(--cyber-red)';
        runExploitBtn.disabled = true;
        vulnSelect.disabled = true;

        const printLine = (text, type = 'info') => {
            const line = document.createElement('p');
            line.className = 'term-line';

            const timeStr = getCurrentTime();
            let prefix = `<span class='text-mute'>[${timeStr}]</span> `;

            if (type === 'success') {
                prefix += "<span class='text-green'>[FOUND]</span> ";
                line.style.color = 'var(--neon-green)';
            } else if (type === 'warn') {
                prefix += "<span class='text-red'>[WARN]</span> ";
                line.style.color = 'var(--cyber-red)';
            } else {
                prefix += "<span class='text-blue'>[INFO]</span> ";
                line.style.color = 'var(--electric-blue)';
            }

            line.innerHTML = `${prefix}${escapeHTML(text)}`;
            exploitConsoleBody.appendChild(line);
            exploitConsoleBody.scrollTop = exploitConsoleBody.scrollHeight;
        };

        const finalizeExploit = () => {
            exploitStatus.textContent = 'DONE';
            exploitStatus.style.borderColor = 'var(--neon-green)';
            exploitStatus.style.color = 'var(--neon-green)';
            runExploitBtn.disabled = false;
            vulnSelect.disabled = false;
        };

        setTimeout(() => {
            printLine(`Lab target: http://dvwa.local/vulnerabilities/${targetVuln}/`, 'info');
        }, 250);

        setTimeout(() => {
            printLine('Running Nmap reconnaissance & port scan against DVWA lab host...', 'info');
        }, 850);

        setTimeout(() => {
            printLine('Nmap result: Port 80/tcp OPEN (Apache httpd) | Port 3306/tcp FILTERED.', 'info');
        }, 1600);

        setTimeout(() => {
            printLine(`Testing input vector with payload: ${currentPayload}`, 'warn');
        }, 2350);

        setTimeout(() => {
            if (targetVuln === 'sqli') {
                printLine('Identified SQL Injection: unvalidated user input altered backend SQL query.', 'success');
                printLine('Mitigation: use parameterized queries / prepared statements.', 'info');
            } else if (targetVuln === 'xss') {
                printLine('Identified XSS: unescaped script input reflected in browser response.', 'success');
                printLine('Mitigation: enforce context-aware output encoding and CSP headers.', 'info');
            } else if (targetVuln === 'csrf') {
                printLine('Identified CSRF: state-changing request lacked an anti-CSRF token.', 'success');
                printLine('Mitigation: enforce synchronizer CSRF tokens and SameSite cookies.', 'info');
            } else if (targetVuln === 'ssrf') {
                printLine('Identified SSRF: server accepted unvalidated internal URL target.', 'success');
                printLine('Mitigation: validate allowlisted domains and block internal IP ranges.', 'info');
            }
            finalizeExploit();
        }, 3200);
    });

    const openPentestDetails = document.getElementById('openPentestDetails');
    if (openPentestDetails) {
        openPentestDetails.addEventListener('click', () => {
            if (!openModalFn) return;
            openModalFn({
                tag: 'PENETRATION TESTING LAB',
                title: 'Web Application Penetration Testing Lab',
                summary:
                    'Controlled Kali Linux and DVWA security testing lab built to practice reconnaissance, scanning, and identifying OWASP Top 10 web vulnerabilities.',
                bullets: [
                    'Set up a Kali Linux and Damn Vulnerable Web Application (DVWA) isolated lab.',
                    'Performed reconnaissance and port scanning using Nmap to discover open services.',
                    'Practiced identifying SQL Injection (SQLi), Cross-Site Scripting (XSS), CSRF, and SSRF.',
                    'Reviewed root causes and standard defensive remediations for each vulnerability.'
                ]
            });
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

    if (
        !s3PolicyToggle || !sgPolicyToggle || !iamPolicyToggle ||
        !s3ToggleText || !sgToggleText || !iamToggleText ||
        !diagramAttacker || !diagramFlow || !ec2ResourceNode || !s3ResourceNode ||
        !awsOverallStatusCard || !awsOverallStatusText
    ) return;

    function updateAWSDiagram() {
        const isS3Secure = s3PolicyToggle.checked;
        const isSGSecure = sgPolicyToggle.checked;
        const isIAMSecure = iamPolicyToggle.checked;

        if (isS3Secure) {
            s3ToggleText.textContent = 'BLOCK PUBLIC';
            s3ToggleText.className = 'toggle-status-txt text-green';
            s3ResourceNode.className = 'vpc-resource-item secure';
        } else {
            s3ToggleText.textContent = 'PUBLIC ACCESS';
            s3ToggleText.className = 'toggle-status-txt text-red';
            s3ResourceNode.className = 'vpc-resource-item vulnerable';
        }

        if (isSGSecure) {
            sgToggleText.textContent = 'RESTRICTED SSH';
            sgToggleText.className = 'toggle-status-txt text-green';
            ec2ResourceNode.className = 'vpc-resource-item secure';
        } else {
            sgToggleText.textContent = 'OPEN PORT 22';
            sgToggleText.className = 'toggle-status-txt text-red';
            ec2ResourceNode.className = 'vpc-resource-item vulnerable';
        }

        if (isIAMSecure) {
            iamToggleText.textContent = 'LEAST PRIVILEGE';
            iamToggleText.className = 'toggle-status-txt text-green';
        } else {
            iamToggleText.textContent = 'BROAD ACCESS';
            iamToggleText.className = 'toggle-status-txt text-red';
        }

        const secureCount = [isS3Secure, isSGSecure, isIAMSecure].filter(Boolean).length;
        const iconEl = awsOverallStatusCard.querySelector('i');

        if (secureCount === 3) {
            awsOverallStatusCard.className = 'aws-overall-security-card secure';
            awsOverallStatusText.textContent = 'INFRASTRUCTURE STATUS: SECURE';
            if (iconEl) iconEl.setAttribute('data-lucide', 'shield-check');
            diagramAttacker.className = 'diagram-attacker-node node-disabled';
            diagramFlow.className = 'diagram-arrow-flow';
        } else if (secureCount === 2) {
            awsOverallStatusCard.className = 'aws-overall-security-card warning';
            awsOverallStatusText.textContent = 'INFRASTRUCTURE STATUS: WARNING (1 MISCONFIGURATION)';
            if (iconEl) iconEl.setAttribute('data-lucide', 'shield-alert');
            diagramAttacker.className = 'diagram-attacker-node node-active';
            diagramFlow.className = 'diagram-arrow-flow';
        } else {
            awsOverallStatusCard.className = 'aws-overall-security-card compromised';
            awsOverallStatusText.textContent = 'INFRASTRUCTURE STATUS: EXPOSED';
            if (iconEl) iconEl.setAttribute('data-lucide', 'shield-off');
            diagramAttacker.className = 'diagram-attacker-node node-active';
            diagramFlow.className = 'diagram-arrow-flow flow-compromised';
        }

        if (window.lucide) lucide.createIcons();
    }

    s3PolicyToggle.addEventListener('change', updateAWSDiagram);
    sgPolicyToggle.addEventListener('change', updateAWSDiagram);
    iamPolicyToggle.addEventListener('change', updateAWSDiagram);
    updateAWSDiagram();

    const openAWSDetails = document.getElementById('openAWSDetails');
    if (openAWSDetails) {
        openAWSDetails.addEventListener('click', () => {
            if (!openModalFn) return;
            openModalFn({
                tag: 'CLOUD SECURITY LAB',
                title: 'AWS Cloud Security Fundamentals Lab',
                summary:
                    'Practical AWS security configuration lab centered on identity governance, instance network filtering, and storage access hardening.',
                bullets: [
                    'Configured AWS IAM users, groups, and roles following the principle of least privilege.',
                    'Secured an Amazon EC2 instance by configuring Security Groups to restrict inbound traffic.',
                    'Blocked public access on an Amazon S3 bucket to protect stored objects from exposure.'
                ]
            });
        });
    }
}

/* ==========================================================================
   10. INLINE RESUME PREVIEW
   ========================================================================== */
function initResumePreview() {
    const toggleBtn = document.getElementById('toggleResumePreviewBtn');
    const closeBtn = document.getElementById('closeResumePreviewBtn');
    const previewContainer = document.getElementById('resumeInlinePreview');
    const iframe = document.getElementById('resumeIframe');

    if (!toggleBtn || !previewContainer || !iframe) return;

    const resumeSrc = 'assets/Shreyansh_Mangave_Resume.pdf#view=FitH';

    const setPreviewOpen = (open) => {
        previewContainer.hidden = !open;
        toggleBtn.setAttribute('aria-expanded', String(open));
        if (open && !iframe.getAttribute('src')) {
            iframe.setAttribute('src', resumeSrc);
        }
        if (open) {
            previewContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    };

    toggleBtn.addEventListener('click', () => {
        setPreviewOpen(previewContainer.hidden);
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => setPreviewOpen(false));
    }
}

/* ==========================================================================
   11. FLOATING SOC TERMINAL CONSOLE
   ========================================================================== */
function initFloatingTerminal() {
    const widget = document.getElementById('floatingWidget');
    const header = document.getElementById('widgetHeader');
    const body = document.getElementById('widgetBody');
    const minimizeBtn = document.getElementById('widgetMinimize');
    const input = document.getElementById('widgetInput');

    if (!widget || !header || !minimizeBtn || !input || !body) return;

    const toggleMinimize = () => {
        widget.classList.toggle('minimized');
        minimizeBtn.innerHTML = widget.classList.contains('minimized') ? '&plus;' : '&minus;';
    };

    minimizeBtn.addEventListener('click', toggleMinimize);
    header.addEventListener('click', (e) => {
        if (e.target !== minimizeBtn) toggleMinimize();
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = input.value.trim().toLowerCase();
            input.value = '';
            if (!command) return;

            const userLine = document.createElement('div');
            userLine.className = 'widget-log-line';
            userLine.innerHTML = `<span class="widget-time">[${getCurrentTime()}]</span> <span class="widget-prompt">&gt;</span> ${escapeHTML(command)}`;
            body.insertBefore(userLine, input.parentNode);

            processCommand(command, body, input);
            body.scrollTop = body.scrollHeight;
        }
    });
}

function processCommand(cmd, body, inputNode) {
    const responseLine = document.createElement('div');
    responseLine.className = 'widget-log-line';

    let responseText = '';

    switch (cmd) {
        case 'help':
            responseText =
                "Commands:<br>- <span class='text-blue'>status</span>: Profile &amp; location<br>- <span class='text-green'>skills</span>: Core SOC &amp; IT tools<br>- <span class='text-purple'>ping</span>: Connectivity check<br>- <span class='text-blue'>decrypt</span>: Target roles<br>- <span class='text-red'>clear</span>: Clear terminal";
            break;
        case 'status':
            responseText =
                "NODE: shreyansh@pune-node<br>STATUS: <span class='text-green'>ONLINE</span><br>LOC: Pune, Maharashtra<br>ROLE: Technical Support Engineer<br>CERTS: CEH, CPENT, CCNA, AWS";
            break;
        case 'skills':
            responseText =
                "SEC: Splunk (SIEM), Nmap, OWASP Top 10<br>NET: Wireshark, Packet Tracer, TCP/IP, DNS, DHCP<br>OPS: ITIL Ticketing, Windows Admin, Linux, AWS";
            break;
        case 'ping':
            responseText =
                "PING 8.8.8.8 (8.8.8.8): 56 data bytes<br>64 bytes from 8.8.8.8: seq=0 ttl=118 time=12.4 ms<br><span class='text-green'>Connectivity verified.</span>";
            break;
        case 'decrypt':
            responseText =
                "<span class='text-green'>Target Roles: SOC Analyst L1 | Cybersecurity Analyst | Security Operations Analyst | InfoSec Analyst.</span>";
            break;
        case 'clear': {
            const lines = body.querySelectorAll('.widget-log-line');
            lines.forEach((line) => line.remove());
            return;
        }
        default:
            responseText = `sh: command not found: ${escapeHTML(cmd)}. Type 'help' for options.`;
    }

    responseLine.innerHTML = `<span class="widget-time">[${getCurrentTime()}]</span> ${responseText}`;
    body.insertBefore(responseLine, inputNode.parentNode);
}

function getCurrentTime() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
}

/* ==========================================================================
   12. WEB3FORMS CONTACT FORM DELIVERY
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
        setStatus('Sending your message...', 'text-blue');

        try {
            const formData = new FormData(form);
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                body: JSON.stringify(Object.fromEntries(formData))
            });

            const result = await response.json();

            if (response.ok && result.success) {
                form.reset();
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
