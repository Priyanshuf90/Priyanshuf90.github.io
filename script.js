
// =====================================
// PRIYANSHU ZADE - INTERACTIVE PORTFOLIO
// =====================================

"use strict";

const $ = id => document.getElementById(id);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

const delay = ms =>
    new Promise(resolve => setTimeout(resolve, ms));


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = $("menuToggle");
const navLinks = $("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.textContent = "☰";

    });

});


// =====================================
// SCROLL PROGRESS
// =====================================

function updateScrollProgress() {

    const scrollableHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;

    $("scrollProgress").style.width =
        `${Math.min(100, Math.max(0, progress))}%`;

}

window.addEventListener(
    "scroll",
    updateScrollProgress,
    { passive: true }
);

window.addEventListener(
    "resize",
    updateScrollProgress
);

updateScrollProgress();


// =====================================
// ACTIVE NAVIGATION
// =====================================

const sections = document.querySelectorAll(
    "main section[id]"
);

const navigationItems =
    document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {

    let current = "home";

    sections.forEach(section => {

        if (
            window.scrollY >=
            section.offsetTop - 160
        ) {

            current = section.id;

        }

    });

    navigationItems.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${current}`
        );

    });

}

window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
);

updateActiveNavigation();


// =====================================
// TYPING ANIMATION
// =====================================

const typingText = $("typingText");

const typingMessages = [
    "Exploring Security Operations",
    "Learning Network Security",
    "Building Python Applications",
    "Analyzing Security Logs",
    "Future Security Analyst"
];

let messageIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeAnimation() {

    if (reducedMotion.matches) {

        typingText.textContent = typingMessages[0];

        return;

    }

    const message = typingMessages[messageIndex];

    characterIndex += isDeleting ? -1 : 1;

    typingText.textContent =
        message.substring(0, characterIndex);

    let speed = isDeleting ? 35 : 65;

    if (
        !isDeleting &&
        characterIndex === message.length
    ) {

        isDeleting = true;
        speed = 1800;

    } else if (
        isDeleting &&
        characterIndex === 0
    ) {

        isDeleting = false;

        messageIndex =
            (messageIndex + 1) %
            typingMessages.length;

        speed = 350;

    }

    setTimeout(typeAnimation, speed);

}

typeAnimation();


// =====================================
// BUBBLE BUTTON ANIMATION
// =====================================

document.addEventListener("click", event => {

    const button = event.target.closest(".btn");

    if (!button || reducedMotion.matches) return;

    const rect = button.getBoundingClientRect();

    const size = Math.max(
        rect.width,
        rect.height
    );

    const ripple = document.createElement("span");

    ripple.className = "ripple";

    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;

    const x = event.detail === 0
        ? rect.width / 2
        : event.clientX - rect.left;

    const y = event.detail === 0
        ? rect.height / 2
        : event.clientY - rect.top;

    ripple.style.left = `${x - size / 2}px`;
    ripple.style.top = `${y - size / 2}px`;

    button.appendChild(ripple);

    ripple.addEventListener("animationend", () => {

        ripple.remove();

    });

});


// =====================================
// BACKGROUND NETWORK PARTICLES
// =====================================

const canvas = $("networkCanvas");

const ctx = canvas.getContext("2d");

let particles = [];

let canvasWidth = 0;
let canvasHeight = 0;

function resizeCanvas() {

    const ratio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;

    canvas.width = canvasWidth * ratio;
    canvas.height = canvasHeight * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const particleCount =
        canvasWidth < 600 ? 30 : 65;

    particles = Array.from(
        { length: particleCount },
        () => ({

            x: Math.random() * canvasWidth,

            y: Math.random() * canvasHeight,

            vx: (Math.random() - 0.5) * 0.4,

            vy: (Math.random() - 0.5) * 0.4,

            radius: Math.random() * 1.4 + 0.5

        })
    );

}

function drawNetwork() {

    ctx.clearRect(
        0,
        0,
        canvasWidth,
        canvasHeight
    );

    particles.forEach(particle => {

        if (!reducedMotion.matches) {

            particle.x += particle.vx;
            particle.y += particle.vy;

            if (
                particle.x < 0 ||
                particle.x > canvasWidth
            ) {

                particle.vx *= -1;

                particle.x = Math.max(
                    0,
                    Math.min(canvasWidth, particle.x)
                );

            }

            if (
                particle.y < 0 ||
                particle.y > canvasHeight
            ) {

                particle.vy *= -1;

                particle.y = Math.max(
                    0,
                    Math.min(canvasHeight, particle.y)
                );

            }

        }

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "rgba(25, 245, 18, 0.25)";

        ctx.fill();

    });

    for (let i = 0; i < particles.length; i++) {

        for (
            let j = i + 1;
            j < particles.length;
            j++
        ) {

            const a = particles[i];
            const b = particles[j];

            const distance = Math.hypot(
                a.x - b.x,
                a.y - b.y
            );

            if (distance < 130) {

                ctx.beginPath();

                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);

                const opacity =
                    (1 - distance / 130) * 0.09;

                ctx.strokeStyle =
                    `rgba(25, 245, 18, ${opacity})`;

                ctx.lineWidth = 0.7;

                ctx.stroke();

            }

        }

    }

}

function animateNetwork() {

    drawNetwork();

    requestAnimationFrame(animateNetwork);

}

if (ctx) {

    resizeCanvas();

    if (reducedMotion.matches) {

        drawNetwork();

    } else {

        animateNetwork();

    }

    window.addEventListener("resize", () => {

        resizeCanvas();

        if (reducedMotion.matches) {

            drawNetwork();

        }

    });

}


// =====================================
// OSI AND TCP/IP MODEL DATA
// =====================================

const networkModels = {

    osi: [

        {
            number: 7,
            title: "Application",
            description:
                "Provides network services to applications and enables communication through application-level protocols.",
            examples: ["HTTP", "DNS", "FTP", "SMTP"]
        },

        {
            number: 6,
            title: "Presentation",
            description:
                "Handles data representation, encoding, compression and related transformations.",
            examples: ["UTF-8", "JPEG", "Encoding"]
        },

        {
            number: 5,
            title: "Session",
            description:
                "Establishes, manages and terminates communication sessions between applications.",
            examples: ["Session Management", "Dialog Control"]
        },

        {
            number: 4,
            title: "Transport",
            description:
                "Provides end-to-end communication, segmentation and transport-level delivery services.",
            examples: ["TCP", "UDP", "Port Numbers"]
        },

        {
            number: 3,
            title: "Network",
            description:
                "Handles logical addressing and packet routing between different networks.",
            examples: ["IPv4", "IPv6", "ICMP", "Routers"]
        },

        {
            number: 2,
            title: "Data Link",
            description:
                "Handles local network frame transmission, MAC addressing and link-level communication.",
            examples: ["Ethernet", "MAC", "Switches"]
        },

        {
            number: 1,
            title: "Physical",
            description:
                "Transmits raw bits using electrical, optical or radio signals through physical media.",
            examples: ["Cables", "Fiber", "Radio Signals"]
        }

    ],

    tcp: [

        {
            number: 4,
            title: "Application",
            description:
                "Combines application-level networking functions, including communication and data representation.",
            examples: ["HTTP", "DNS", "SMTP", "SSH"]
        },

        {
            number: 3,
            title: "Transport",
            description:
                "Provides process-to-process communication through TCP or UDP.",
            examples: ["TCP", "UDP", "Ports"]
        },

        {
            number: 2,
            title: "Internet",
            description:
                "Handles IP addressing and packet routing across interconnected networks.",
            examples: ["IPv4", "IPv6", "ICMP"]
        },

        {
            number: 1,
            title: "Network Access",
            description:
                "Handles local network transmission, frames and the underlying physical communication media.",
            examples: ["Ethernet", "Wi-Fi", "MAC"]
        }

    ]

};


// =====================================
// INTERACTIVE MODEL RENDERING
// =====================================

function showLayer(layer) {

    $("layerNumber").textContent =
        String(layer.number).padStart(2, "0");

    $("layerTitle").textContent = layer.title;

    $("layerDescription").textContent =
        layer.description;

    const examples = $("layerExamples");

    examples.replaceChildren();

    layer.examples.forEach(example => {

        const tag = document.createElement("span");

        tag.textContent = example;

        examples.appendChild(tag);

    });

}

function renderModel(modelName) {

    const layers = networkModels[modelName];

    const container = $("modelLayers");

    container.replaceChildren();

    layers.forEach((layer, index) => {

        const button =
            document.createElement("button");

        button.className = "layer-button";

        const number =
            document.createElement("span");

        number.textContent =
            String(layer.number).padStart(2, "0");

        button.appendChild(number);

        button.append(
            document.createTextNode(layer.title)
        );

        button.setAttribute(
            "aria-pressed",
            String(index === 0)
        );

        if (index === 0) {

            button.classList.add("active");

        }

        button.addEventListener("click", () => {

            container
                .querySelectorAll("button")
                .forEach(item => {

                    item.classList.remove("active");

                    item.setAttribute(
                        "aria-pressed",
                        "false"
                    );

                });

            button.classList.add("active");

            button.setAttribute(
                "aria-pressed",
                "true"
            );

            showLayer(layer);

        });

        container.appendChild(button);

    });

    showLayer(layers[0]);

}

document
    .querySelectorAll("[data-model]")
    .forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelectorAll("[data-model]")
                .forEach(item => {

                    item.classList.remove("selected");

                    item.setAttribute(
                        "aria-pressed",
                        "false"
                    );

                });

            button.classList.add("selected");

            button.setAttribute(
                "aria-pressed",
                "true"
            );

            renderModel(button.dataset.model);

        });

    });

renderModel("osi");


// =====================================
// NETWORK PACKET SIMULATION
// =====================================

let networkRunning = false;

let packetCounter = 0;

let packetTimer = null;

const packetButton = $("packetButton");

const networkDiagram = $("networkDiagram");

function stopNetwork() {

    networkRunning = false;

    clearInterval(packetTimer);

    packetTimer = null;

    networkDiagram.classList.remove("running");

    packetButton.textContent =
        "▶ Transmit Packets";

    $("networkStatus").textContent = "IDLE";

}

function startNetwork() {

    networkRunning = true;

    networkDiagram.classList.add("running");

    packetButton.textContent =
        "■ Stop Transmission";

    $("networkStatus").textContent = "ACTIVE";

    packetTimer = setInterval(() => {

        packetCounter++;

        $("packetCount").textContent =
            packetCounter;

    }, 1500);

}

packetButton.addEventListener("click", () => {

    if (networkRunning) {

        stopNetwork();

    } else {

        startNetwork();

    }

});

$("resetNetwork").addEventListener("click", () => {

    stopNetwork();

    packetCounter = 0;

    $("packetCount").textContent = "0";

});


// =====================================
// INTERACTIVE TERMINAL
// =====================================

const terminalOutput = $("terminalOutput");

const commandInput = $("commandInput");

const commandHistory = [];

let historyIndex = 0;

const terminalCommands = {

    help:
`Available commands:

help       - Show available commands
whoami     - Display user identity
about      - Professional introduction
skills     - Technical skills
projects   - Project information
education  - Academic details
contact    - Contact information
ls         - List portfolio directories
pwd        - Current directory
date       - Current date and time
uname      - Simulated system information
clear      - Clear terminal output

Tab: Autocomplete
Up/Down: Command history
Ctrl+L: Clear terminal`,

    whoami:
`Priyanshu Zade
Cybersecurity | Python Developer
Final-year B.Tech CSE Student`,

    about:
`Name: Priyanshu Zade
Location: Nagpur, Maharashtra, India

Primary career interest:
Cybersecurity and Security Operations.

Technical interests:
Networking, Linux, Python development,
scripting and automation.

Currently open to internship opportunities.`,

    skills:
`[ CYBERSECURITY ]

TCP/IP
HTTP
IP and MAC Addressing
ARP
Wireshark Fundamentals
Security Operations Concepts

[ DEVELOPMENT ]

Python
C
C++
Flask
SQL
Scripting and Automation

[ SYSTEMS ]

Linux
Kali Linux
Windows
Git Fundamentals`,

    projects:
`[01] Multimodal Biometric Attendance System

CNN-based biometric attendance.
Backend: Flask
Database: SQL

[02] Python Security Log Analyzer

Status: In Development

Read -> Analyze -> Detect -> Alert`,

    education:
`B.Tech Computer Science Engineering

G.H. Raisoni University, Amravati

Expected Graduation: 2027
CGPA: 7.10`,

    contact:
`GitHub:
https://github.com/Priyanshuf90

LinkedIn:
https://www.linkedin.com/in/priyanshu-zade-aa8a6b27b

Email:
zadepriyanshu98@gmail.com`,

    ls:
`about.txt
skills.txt
education.txt
cybersecurity/
python/
projects/
contact.txt`,

    pwd:
        "/home/visitor/priyanshu-portfolio",

    uname:
        "PortfolioOS 1.0 | Browser-based terminal"

};

const commandNames = [
    ...Object.keys(terminalCommands),
    "date",
    "clear"
];

function printTerminal(text, className = "") {

    const line = document.createElement("p");

    line.textContent = text;

    if (className) {

        line.className = className;

    }

    terminalOutput.appendChild(line);

    terminalOutput.scrollTop =
        terminalOutput.scrollHeight;

}

function executeCommand(rawCommand) {

    const raw = rawCommand.trim();

    const command = raw.toLowerCase();

    if (!command) return;

    commandHistory.push(raw);

    historyIndex = commandHistory.length;

    commandInput.value = "";

    if (command === "clear") {

        terminalOutput.replaceChildren();

        return;

    }

    printTerminal(
        `visitor@priyanshu:~$ ${raw}`,
        "terminal-command"
    );

    if (command === "date") {

        printTerminal(
            new Date().toLocaleString()
        );

    } else if (
        Object.prototype.hasOwnProperty.call(
            terminalCommands,
            command
        )
    ) {

        printTerminal(
            terminalCommands[command]
        );

    } else {

        printTerminal(
            `Command not found: ${raw}\n` +
            "Type 'help' for available commands."
        );

    }

}

$("terminalForm").addEventListener(
    "submit",
    event => {

        event.preventDefault();

        executeCommand(commandInput.value);

    }
);

document
    .querySelectorAll("[data-command]")
    .forEach(button => {

        button.addEventListener("click", () => {

            executeCommand(
                button.dataset.command
            );

            commandInput.focus({
                preventScroll: true
            });

        });

    });

$("terminalClear").addEventListener("click", () => {

    executeCommand("clear");

});


// =====================================
// TERMINAL HISTORY AND AUTOCOMPLETE
// =====================================

commandInput.addEventListener("keydown", event => {

    if (event.key === "ArrowUp") {

        event.preventDefault();

        if (historyIndex > 0) {

            historyIndex--;

            commandInput.value =
                commandHistory[historyIndex];

        }

    }

    if (event.key === "ArrowDown") {

        event.preventDefault();

        if (
            historyIndex < commandHistory.length
        ) {

            historyIndex++;

            commandInput.value =
                commandHistory[historyIndex] || "";

        }

    }

    if (
        event.key === "Tab" &&
        commandInput.value.trim()
    ) {

        const prefix =
            commandInput.value.toLowerCase();

        const matches = commandNames.filter(
            command => command.startsWith(prefix)
        );

        if (matches.length === 1) {

            event.preventDefault();

            commandInput.value = matches[0];

        } else if (matches.length > 1) {

            event.preventDefault();

            printTerminal(
                matches.join("    "),
                "green-text"
            );

        }

    }

    if (
        event.ctrlKey &&
        event.key.toLowerCase() === "l"
    ) {

        event.preventDefault();

        terminalOutput.replaceChildren();

    }

});


// =====================================
// TERMINAL CLOCK
// =====================================

function updateClock() {

    $("terminalClock").textContent =
        new Date().toLocaleTimeString("en-GB");

}

updateClock();

setInterval(updateClock, 1000);


// =====================================
// PYTHON SIMULATION CONTROLS
// =====================================

const failedAttempts = $("failedAttempts");

const threshold = $("threshold");

const pythonOutput = $("pythonOutput");

const runPython = $("runPython");

failedAttempts.addEventListener("input", () => {

    $("attemptValue").textContent =
        failedAttempts.value;

});

threshold.addEventListener("input", () => {

    $("thresholdValue").textContent =
        threshold.value;

});


// =====================================
// PYTHON SECURITY LOG ANALYZER DEMO
// =====================================

runPython.addEventListener("click", async () => {

    runPython.disabled = true;

    const attempts = Number(failedAttempts.value);

    const detectionThreshold =
        Number(threshold.value);

    pythonOutput.textContent =
        "[INFO] Loading sample logs...";

    await delay(
        reducedMotion.matches ? 0 : 450
    );

    pythonOutput.textContent +=
        "\n[INFO] Counting failed login attempts...";

    await delay(
        reducedMotion.matches ? 0 : 450
    );

    const logs = Array(attempts).fill(
        "192.168.1.50"
    );

    const counts = new Map();

    logs.forEach(ip => {

        counts.set(
            ip,
            (counts.get(ip) || 0) + 1
        );

    });

    const results = [];

    for (const [ip, count] of counts) {

        results.push(
            `Source IP: ${ip}`,
            `Failed attempts: ${count}`,
            `Threshold: ${detectionThreshold}`,
            ""
        );

        if (count >= detectionThreshold) {

            results.push(
                "[ALERT] Suspicious login pattern",
                "Possible brute-force activity.",
                "Further investigation required."
            );

        } else {

            results.push(
                "[INFO] No threshold alert generated.",
                "Continue monitoring."
            );

        }

    }

    results.push(
        "",
        "[OK] Simulation completed."
    );

    pythonOutput.textContent =
        results.join("\n");

    runPython.disabled = false;

});


// =====================================
// SCROLL REVEAL
// =====================================

if (
    "IntersectionObserver" in window &&
    !reducedMotion.matches
) {

    const revealObserver =
        new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        }, {

            threshold: 0.08

        });

    document.documentElement.classList.add(
        "js-ready"
    );

    document
        .querySelectorAll(".reveal")
        .forEach(element => {

            revealObserver.observe(element);

        });

}


// =====================================
// FOOTER YEAR
// =====================================

$("year").textContent =
    new Date().getFullYear();


// =====================================
// INITIALIZATION
// =====================================

console.log(
    "%c PRIYANSHU ZADE | PORTFOLIO ONLINE ",
    "color:#19f512;background:#090d0a;font-size:16px"
);
