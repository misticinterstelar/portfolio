<?php

// ============================================================
// PORTFOLIO RPG — DATA
// ============================================================

$name  = "Rim Moutai";
$email = "25rimmoutai@gmail.com";
$linkedin = "https://www.linkedin.com/in/rim-moutai-208372279";
$github = "https://github.com/misticinterstelar";

$saves = [
    [
        "title" => "EMSI Tangier",
        "sub" => "Engineering Cycle in Software Engineering · 2024 – Present",
        "text" => "3rd-year Software Engineering student exploring cybersecurity, embedded systems, automation, AI development, algorithms, databases, and networks.",
        "tag" => "Playing now",
        "color" => "#8fe0b8"
    ],
    [
        "title" => "Abdelmalek Essaâdi University",
        "sub" => "Management Studies (3rd Year) · Present",
        "text" => "A second campaign running in parallel that teaches me how businesses actually operate and grow.",
        "tag" => "Playing now",
        "color" => "#ffd986"
    ],
    [
        "title" => "Next world: USA, 2027",
        "sub" => "Software Engineering / Computer Science",
        "text" => "I plan to continue my studies in the U.S. TOEFL iBT 90/120 is already done.",
        "tag" => "Loading",
        "color" => "#b8a4ff"
    ]
];

$projects = [
    [
        "title" => "Personal AI Assistant",
        "kind" => "AI & automation",
        "tag" => "In progress",
        "color" => "#b8a4ff",
        "summary" => "A personal AI assistant built in Python to automate daily tasks, manage information, and experiment with natural language interaction.",
        "details" => [
            "Designing and building a personal AI assistant in Python to automate everyday workflows and organize information.",
            "Experimenting with natural language interaction for practical daily assistance.",
            "Exploring a modular architecture for integrating local scripts, APIs, and custom workflows.",
            "Timeline: 2026 – Present."
        ]
    ],
    [
        "title" => "Arduino Line Follower Robot",
        "kind" => "Embedded systems",
        "tag" => "Completed",
        "color" => "#ff8fb1",
        "summary" => "An autonomous Arduino robot (2026) that detects and follows a track using infrared sensors and real-time motor control.",
        "details" => [
            "Hardware: Arduino Uno, IR line sensors, L298N motor driver, two DC motors, 7.4V battery.",
            "Software: Arduino C++, analogRead() sensor thresholds, real-time feedback handling, and PWM motor control logic.",
            "Calibrated the sensors with potentiometers and balanced the two motors for steady tracking.",
            "My part of the group project: sensor integration, methodology, and code explanation.",
            "Report: problem, objective, methodology, components, wiring, code, cost, conclusion, and future work."
        ]
    ],
    [
        "title" => "This portfolio",
        "kind" => "Web development",
        "tag" => "Completed",
        "color" => "#8fe0b8",
        "summary" => "The site you are on, built as a game.",
        "details" => [
            "HTML and CSS for the look, JavaScript for the lamp, RPG progression, quest navigation, project popups, trophies and the pixel companion.",
            "PHP arrays hold my data and render every section.",
            "A PHP contact form that validates and sends messages.",
            "Persistent player progress is stored locally in the browser."
        ]
    ],
    [
        "title" => "Paper-bag business website",
        "kind" => "Web + digital marketing",
        "tag" => "Next quest",
        "color" => "#ffd986",
        "summary" => "A website and online presence for a family business that makes custom paper shopping bags.",
        "details" => [
            "Show the products and make customer inquiries easy, so the same WhatsApp questions stop repeating.",
            "Promote the business on Instagram.",
            "Combines web development, digital marketing and management on a real business.",
            "Status: planning."
        ]
    ],
    [
        "title" => "Cybersecurity lab",
        "kind" => "Cybersecurity",
        "tag" => "Locked",
        "color" => "#b8a4ff",
        "lock" => true,
        "minLevel" => 7,
        "summary" => "A future lab for documenting hands-on cybersecurity exercises and experiments.",
        "details" => [
            "Unlock requirement: reach Level 7.",
            "Status: future quest."
        ]
    ]
];

$skills = [
    ["group" => "Programming", "items" => ["Java", ".NET"], "built" => ["C", "C++", "Arduino C++", "Python"]],
    ["group" => "Web", "items" => ["Angular", "React"], "built" => ["HTML", "CSS", "JavaScript", "PHP"]],
    ["group" => "Computer science", "items" => ["NoSQL", "Operating systems", "Networks", "Software engineering"], "built" => ["Object-Oriented Programming", "Algorithms", "Data structures", "SQL"]],
    ["group" => "Tech frontiers", "items" => ["Cloud computing", "DevOps"], "built" => ["Workflow automation", "AI development", "Cybersecurity"]],
    ["group" => "Tools & systems", "items" => [], "built" => ["Unix/Linux", "GitHub", "Arduino IDE"]],
    ["group" => "Hardware", "items" => [], "built" => ["Arduino", "IR sensors", "Motor control (L298N)", "Embedded systems", "Electronics prototyping"]],
    ["group" => "Business", "items" => ["Management", "Digital marketing"], "built" => ["Sales", "Customer communication", "Business operations"]],
    ["group" => "Human skills", "items" => ["Communication"], "built" => ["Teamwork", "Adaptability", "Time management", "Working while studying", "Problem solving"]],
    ["group" => "Languages", "items" => [], "built" => ["Arabic (Native)", "French (Fluent)", "English (Fluent · TOEFL 90/120)"]]
];

$jobs = [
    [
        "title" => "Software Automation Intern",
        "sub" => "Early-Stage Startup · Tangier, Morocco (Summer 2026)",
        "text" => "Designed and implemented Python workflow automation scripts for data entry, file organization, and internal reporting. Automated scheduled data extraction and email/notification triggers while collaborating directly with founders to remove bottlenecks.",
        "tag" => "Paid internship",
        "color" => "#8fe0b8"
    ],
    [
        "title" => "Sales & Production Operator",
        "sub" => "Family paper-bag business · Tangier (Summers, Age 15 – Present)",
        "text" => "Participated in producing custom cardboard and paper shopping bags in a fast-paced environment, collaborating with production and sales teams to hit daily targets and serve clients.",
        "tag" => "Ongoing",
        "color" => "#ffd986"
    ],
    [
        "title" => "Telemarketer / Academic Advisor",
        "sub" => "Customer-facing role · Summer job",
        "text" => "Guided prospective students, answered program inquiries with clear communication, and built strong advising skills that complement my management studies.",
        "tag" => "Experience",
        "color" => "#ff8fb1"
    ]
];

$trophies = [
    ["icon" => "💼", "title" => "Software Automation Intern", "text" => "Completed a paid internship building Python workflow automation (Summer 2026)"],
    ["icon" => "🛡️", "title" => "Cybersecurity Fundamentals", "text" => "EMSI Training certification · 2025"],
    ["icon" => "🐧", "title" => "The Unix Workbench", "text" => "Coursera certification · November 2026"],
    ["icon" => "⚙️", "title" => "OOP in C++", "text" => "Coursera certification · Introduction à la programmation orientée objet (Nov 2026)"],
    ["icon" => "⚡", "title" => "Interactivity with JavaScript", "text" => "Coursera certification · November 2026"],
    ["icon" => "🗣️", "title" => "TOEFL iBT 90/120", "text" => "Fluent English score for my U.S. plans"],
    ["icon" => "🏆", "title" => "Arduino & AI House Hackathon 2025", "text" => "Collaborated under time pressure to prototype hardware and AI-driven solutions"],
    ["icon" => "🤖", "title" => "Robot online", "text" => "Built an autonomous Arduino line follower robot (2026)"],
    ["icon" => "🤝", "title" => "EDSC Co-Coordinator", "text" => "Co-coordinating club activities, events, and team initiatives"],
    ["icon" => "💡", "title" => "InnovxTech member", "text" => "Engaged in technology workshops, peer learning, and innovation events"],
    ["icon" => "🦁", "title" => "Lions Clubs International", "text" => "Joined in my first year of membership"],
    ["icon" => "🔒", "title" => "Next world: USA 2027", "text" => "Unlocks when the U.S. chapter begins", "lock" => true]
];

function e($s) {
    return htmlspecialchars($s, ENT_QUOTES, "UTF-8");
}

// ============================================================
// CONTACT FORM
// ============================================================

$note = "";
$noteKey = "";
$sent = false;

if (($_SERVER["REQUEST_METHOD"] ?? "GET") === "POST") {
    if (!empty($_POST["website"])) {
        exit;
    }

    $from = str_replace(["\r", "\n"], " ", trim($_POST["name"] ?? ""));
    $mail = trim($_POST["email"] ?? "");
    $message = trim($_POST["message"] ?? "");

    if ($from === "" || $message === "") {
        $note = "Please fill in your name and message.";
        $noteKey = "form.errorRequired";
    } elseif (!filter_var($mail, FILTER_VALIDATE_EMAIL)) {
        $note = "That email doesn't look right.";
        $noteKey = "form.errorEmail";
    } else {
        $sent = mail(
            $email,
            "Portfolio message from $from",
            $message,
            "Reply-To: $mail"
        );

        $note = $sent
            ? "Sent! I'll reply soon ♥"
            : "Couldn't send it. Try emailing me directly.";
        $noteKey = $sent ? "form.sent" : "form.errorSend";
    }
}
?>
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">

    <title data-i18n-title="page.title"><?= e($name) ?> | Student, builder, player one</title>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700&family=Press+Start+2P&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>

<body>

<div class="xp" aria-live="polite">
    <span id="lv">Lv 1</span>
    <i><b id="xpb"></b></i>
    <small id="xplabel">0 / 80 XP</small>
</div>

<header>
    <span class="logo"><?= e($name) ?></span>
    <div class="header-actions">
        <label class="language-label" for="languageSwitcher" data-i18n="language.label">Language</label>
        <select id="languageSwitcher" class="language-switcher" aria-label="Select language" data-i18n-aria-label="language.aria">
            <option value="en">English</option>
            <option value="fr">Français</option>
            <option value="es">Español</option>
        </select>
        <button class="btn ghost" id="jump"><span data-i18n="nav.jump">Jump to</span> <kbd>Ctrl K</kbd></button>
    </div>
</header>

<main>

    <!-- ====================================================== -->
    <!-- HERO -->
    <!-- ====================================================== -->

    <section class="hero" id="home">
        <span class="spark" style="left:46%;top:10%" aria-hidden="true">✦</span>
        <span class="spark" style="left:90%;top:24%;animation-delay:-1s" aria-hidden="true">✧</span>
        <span class="spark" style="left:4%;top:86%;animation-delay:-2s" aria-hidden="true">✦</span>

        <div>
            <span class="hi"><span data-i18n="hero.playerPrefix">Player 1:</span> <?= e($name) ?> 🎮</span>
            <h1 data-i18n="hero.title">Level 3 engineer with a management side class.</h1>

            <p class="lead" data-i18n="hero.lead">
                Software Engineering student at EMSI Tangier and 3rd-year Management student at Abdelmalek Essaâdi University.
                I build hands-on engineering projects across automation, AI, embedded systems, and cybersecurity.
            </p>

            <p class="stats">
                <span data-i18n="hero.stat0">Software engineering</span>
                <span data-i18n="hero.stat1">Management</span>
                <span data-i18n="hero.stat2">Cybersecurity</span>
                <span data-i18n="hero.stat3">Embedded systems</span>
                <span data-i18n="hero.stat4">Automation &amp; AI</span>
            </p>

            <div class="row">
                <a class="btn" href="#quests" data-i18n="hero.openQuests">Open the quest log</a>
                <a class="btn ghost" href="cv.pdf" target="_blank" rel="noopener" data-i18n="hero.downloadCv">Download my CV</a>
            </div>

            <!-- PLAYER PROFILE -->
            <article class="profile" id="profile">
                <div class="profile-top">
                    <div>
                        <div class="profile-label" data-i18n="profile.label">Player profile</div>
                        <h3><?= e($name) ?></h3>
                        <div class="profile-label" data-i18n="profile.constellation">Player constellation</div>
                    </div>

                    <!-- Pixel constellation instead of a cat avatar -->
                    <div class="constellation" aria-hidden="true">
                        <svg viewBox="0 0 190 130" shape-rendering="crispEdges">
                            <path class="constellation-line" d="M25 92L57 55L92 78L120 35L154 57L169 21" />
                            <path class="constellation-line" d="M57 55L77 20L120 35" />
                            <path class="constellation-line" d="M92 78L131 101L154 57" />

                            <g class="constellation-star star-1">
                                <rect x="22" y="89" width="7" height="7" />
                                <rect x="24" y="86" width="3" height="13" />
                            </g>
                            <g class="constellation-star star-2">
                                <rect x="53" y="51" width="9" height="9" />
                                <rect x="56" y="47" width="3" height="17" />
                            </g>
                            <g class="constellation-star star-3">
                                <rect x="88" y="74" width="9" height="9" />
                                <rect x="91" y="70" width="3" height="17" />
                            </g>
                            <g class="constellation-star star-4">
                                <rect x="116" y="31" width="9" height="9" />
                                <rect x="119" y="27" width="3" height="17" />
                            </g>
                            <g class="constellation-star star-5">
                                <rect x="150" y="53" width="8" height="8" />
                                <rect x="152" y="49" width="4" height="16" />
                            </g>
                            <g class="constellation-star star-6">
                                <rect x="165" y="17" width="8" height="8" />
                                <rect x="167" y="13" width="4" height="16" />
                            </g>
                            <g class="constellation-star star-7">
                                <rect x="73" y="16" width="8" height="8" />
                                <rect x="75" y="12" width="4" height="16" />
                            </g>
                            <g class="constellation-star star-8">
                                <rect x="127" y="97" width="8" height="8" />
                                <rect x="129" y="93" width="4" height="16" />
                            </g>

                            <text x="15" y="116" data-i18n="profile.build">BUILD</text>
                            <text x="84" y="113" data-i18n="profile.learn">LEARN</text>
                            <text x="143" y="92" data-i18n="profile.grow">GROW</text>
                        </svg>
                    </div>
                </div>

                <p class="constellation-note" data-i18n="profile.note">
                    A little map of the path: build things, keep learning, and grow toward the next world.
                </p>

                <div class="profile-grid">
                    <div class="profile-stat">
                        <strong data-i18n="profile.class">Class</strong>
                        <span data-i18n="profile.engineer">Software Engineer</span>
                    </div>
                    <div class="profile-stat">
                        <strong data-i18n="profile.secondaryClass">Secondary class</strong>
                        <span data-i18n="hero.stat1">Management</span>
                    </div>
                    <div class="profile-stat">
                        <strong data-i18n="profile.specializations">Specializations</strong>
                        <span data-i18n="profile.specializationList">Automation · AI · Embedded · Cybersecurity</span>
                    </div>
                    <div class="profile-stat">
                        <strong data-i18n="profile.nextWorld">Next world</strong>
                        <span>USA — 2027</span>
                    </div>
                </div>

                <div class="profile-xp">
                    <div class="profile-xp-line">
                        <span id="profileLevel">Lv 1</span>
                        <span id="profileXp">0 / 80 XP</span>
                    </div>
                    <div class="profile-bar"><b id="profileBar"></b></div>
                </div>

                <div class="save-panel">
                    <span class="save-state">
                        <span class="save-dot"></span>
                        <span id="saveStatus" data-i18n="save.saved">Progress saved locally</span>
                    </span>
                    <button class="btn danger" type="button" id="resetSave" data-i18n="profile.resetSave">Reset save</button>
                </div>
            </article>
        </div>

        <!-- LAMP -->
        <button class="lamp" id="lamp" aria-label="Toggle the lamp" data-i18n-aria-label="lamp.toggle">
            <svg viewBox="0 0 390 340" aria-hidden="true">
                <polygon class="cone" points="118,118 222,118 312,308 28,308" fill="var(--gold)"/>
                <rect x="0" y="308" width="390" height="10" rx="5" fill="var(--line)"/>
                <ellipse cx="110" cy="300" rx="46" ry="9" fill="var(--ink)"/>
                <path d="M110 294V200L165 100" stroke="var(--ink)" stroke-width="7" stroke-linecap="round" fill="none"/>
                <path d="M140 70H200L224 118H116Z" fill="var(--gold)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/>
                <rect x="132" y="288" width="72" height="20" rx="10" fill="var(--moss)" stroke="var(--ink)" stroke-width="3"/>
                <circle cx="150" cy="298" r="4" fill="var(--ink)"/>
                <circle cx="184" cy="296" r="3" fill="var(--ink)"/>
                <circle cx="192" cy="300" r="3" fill="var(--ink)"/>
                <rect x="236" y="268" width="38" height="38" rx="9" fill="var(--rose)" stroke="var(--ink)" stroke-width="3"/>
                <path d="M274 276q16 2 0 20" fill="none" stroke="var(--ink)" stroke-width="3"/>
                <path class="steam" pathLength="24" d="M248 258q-7-9 0-17t0-17" fill="none" stroke="var(--mute)" stroke-width="3" stroke-linecap="round"/>
                <path class="steam" pathLength="24" style="animation-delay:-1.6s" d="M262 258q-7-9 0-17t0-17" fill="none" stroke="var(--mute)" stroke-width="3" stroke-linecap="round"/>

                <!-- original desk cat -->
                <path d="M366 298q24-6 12-34" fill="none" stroke="var(--ink)" stroke-width="12" stroke-linecap="round"/>
                <path d="M366 298q24-6 12-34" fill="none" stroke="var(--lilac)" stroke-width="6" stroke-linecap="round"/>
                <ellipse cx="335" cy="288" rx="36" ry="21" fill="var(--lilac)" stroke="var(--ink)" stroke-width="3"/>
                <polygon points="314,250 316,224 337,240" fill="var(--lilac)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>
                <polygon points="333,240 354,224 357,250" fill="var(--lilac)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>
                <circle cx="335" cy="262" r="24" fill="var(--lilac)" stroke="var(--ink)" stroke-width="3"/>
                <ellipse class="blink" cx="326" cy="261" rx="3" ry="4.5" fill="var(--ink)"/>
                <ellipse class="blink" cx="344" cy="261" rx="3" ry="4.5" fill="var(--ink)"/>
                <circle cx="318" cy="270" r="4.5" fill="var(--rose)" opacity=".7"/>
                <circle cx="352" cy="270" r="4.5" fill="var(--rose)" opacity=".7"/>
                <path d="M331 269q4 4 8 0" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
            <small data-i18n="lamp.tap">Tap the lamp</small>
        </button>
    </section>


    <!-- ====================================================== -->
    <!-- WORLD MAP -->
    <!-- ====================================================== -->

    <section class="sec" id="world">
        <div class="section-head">
            <div>
                <div class="section-kicker" data-i18n="map.kicker">Overworld</div>
                <h2 data-i18n="map.title">World map</h2>
            </div>
            <span class="map-hint" data-i18n="map.hint">Tap a location to fast-travel</span>
        </div>
        <p data-i18n="map.desc">Explore locations to reveal more of the player behind the portfolio.</p>

        <div class="world-map">
            <div class="map-grid">
                <button class="map-node" data-node="home" data-target="home" data-min-level="1">
                    <span class="map-icon">🏠</span><b data-i18n="map.home">Home Base</b><small class="map-level" data-i18n="common.unlocked">Unlocked</small>
                </button>
                <button class="map-node" data-node="saves" data-target="saves" data-min-level="1">
                    <span class="map-icon">💾</span><b data-i18n="map.saves">Save Files</b><small class="map-level" data-i18n="common.unlocked">Unlocked</small>
                </button>
                <button class="map-node" data-node="quests" data-target="quests" data-min-level="2">
                    <span class="map-icon">⚔️</span><b data-i18n="map.quests">Quest Log</b><small class="map-level">Lv 2</small>
                </button>
                <button class="map-node" data-node="skills" data-target="skills" data-min-level="3">
                    <span class="map-icon">🌳</span><b data-i18n="map.skills">Skill Tree</b><small class="map-level">Lv 3</small>
                </button>
                <button class="map-node" data-node="jobs" data-target="jobs" data-min-level="4">
                    <span class="map-icon">💼</span><b data-i18n="map.jobs">Side Quests</b><small class="map-level">Lv 4</small>
                </button>
                <button class="map-node" data-node="trophies" data-target="trophies" data-min-level="5">
                    <span class="map-icon">🏆</span><b data-i18n="map.trophies">Trophy Case</b><small class="map-level">Lv 5</small>
                </button>
                <button class="map-node" data-node="contact" data-target="contact" data-min-level="6">
                    <span class="map-icon">💌</span><b data-i18n="map.contact">Final Boss</b><small class="map-level">Lv 6</small>
                </button>
                <button class="map-node" data-node="cyber" data-target="quests" data-min-level="7">
                    <span class="map-icon">🔐</span><b data-i18n="map.cyber">Cyber Lab</b><small class="map-level">Lv 7</small>
                </button>
            </div>
        </div>
    </section>


    <!-- ====================================================== -->
    <!-- SAVE FILES -->
    <!-- ====================================================== -->

    <section class="sec" id="saves" data-xp="90">
        <div class="section-kicker" data-i18n="saves.kicker">Campaigns</div>
        <h2 data-i18n="saves.title">Save files</h2>
        <p data-i18n="saves.desc">Two campaigns running at once, and a third one loading.</p>

        <div class="saves">
            <?php foreach ($saves as $i => $g): ?>
                <article class="save <?= !empty($g["lock"]) ? "lock" : "" ?>" style="--c:<?= e($g["color"]) ?>">
                    <span class="tag" data-i18n="save.<?= $i ?>.tag"><?= e($g["tag"]) ?></span>
                    <h3 data-i18n="save.<?= $i ?>.title"><?= e($g["title"]) ?></h3>
                    <b data-i18n="save.<?= $i ?>.sub"><?= e($g["sub"]) ?></b>
                    <p data-i18n="save.<?= $i ?>.text"><?= e($g["text"]) ?></p>
                </article>
            <?php endforeach; ?>
        </div>

        <div class="return-map-wrap">
            <button class="return-map" type="button" data-return-map>
                <span class="return-map-arrow">↟</span>
                <span data-i18n="return.map">Return to World Map</span>
                <small data-i18n="return.area">Choose your next area</small>
            </button>
        </div>
    </section>


    <!-- ====================================================== -->
    <!-- QUEST LOG -->
    <!-- ====================================================== -->

    <section class="sec" id="quests" data-xp="100">
        <div class="section-kicker" data-i18n="quests.kicker">Missions</div>
        <h2 data-i18n="quests.title">Quest log</h2>
        <p data-i18n="quests.desc">Open projects for details. The cyber quest unlocks at Level 7.</p>

        <div id="shelf">
            <?php foreach ($projects as $i => $g): ?>
                <button
                    class="cart <?= !empty($g["lock"]) ? "locked" : "" ?>"
                    data-i="<?= $i ?>"
                    data-min-level="<?= (int)($g["minLevel"] ?? 1) ?>"
                    aria-disabled="<?= !empty($g["lock"]) ? "true" : "false" ?>"
                    style="--c:<?= e($g["color"]) ?>"
                >
                    <b data-i18n="project.<?= $i ?>.title"><?= e($g["title"]) ?></b>
                    <small data-i18n="project.<?= $i ?>.kind"><?= e($g["kind"]) ?></small>
                    <em class="<?= !empty($g["lock"]) ? "lock-badge" : "" ?>" data-i18n="project.<?= $i ?>.tag">
                        <?= !empty($g["lock"]) ? "Lv " . (int)($g["minLevel"] ?? 1) : e($g["tag"]) ?>
                    </em>
                </button>
            <?php endforeach; ?>
        </div>

        <div class="return-map-wrap">
            <button class="return-map" type="button" data-return-map>
                <span class="return-map-arrow">↟</span>
                <span data-i18n="return.map">Return to World Map</span>
                <small data-i18n="return.quest">Choose your next quest</small>
            </button>
        </div>
    </section>


    <!-- ====================================================== -->
    <!-- SKILLS -->
    <!-- ====================================================== -->

    <section class="sec" id="skills" data-xp="90">
        <div class="section-kicker" data-i18n="skills.kicker">Abilities</div>
        <h2 data-i18n="skills.title">Skill tree</h2>
        <p data-i18n="skills.desc">Gold stars mark skills I've used in a real project or job.</p>

        <div class="saves">
            <?php foreach ($skills as $si => $g): ?>
                <div class="grp">
                    <h3 data-i18n="skill.group.<?= $si ?>"><?= e($g["group"]) ?></h3>
                    <ul class="chips">
                        <?php foreach ($g["built"] as $bi => $x): ?>
                            <li class="built" data-i18n="skill.<?= $si ?>.built.<?= $bi ?>">★ <?= e($x) ?></li>
                        <?php endforeach; ?>
                        <?php foreach ($g["items"] as $ii => $x): ?>
                            <li data-i18n="skill.<?= $si ?>.item.<?= $ii ?>"><?= e($x) ?></li>
                        <?php endforeach; ?>
                    </ul>
                </div>
            <?php endforeach; ?>
        </div>

        <div class="return-map-wrap">
            <button class="return-map" type="button" data-return-map>
                <span class="return-map-arrow">↟</span>
                <span data-i18n="return.map">Return to World Map</span>
                <small data-i18n="return.skill">Choose your next skill</small>
            </button>
        </div>
    </section>


    <!-- ====================================================== -->
    <!-- JOBS -->
    <!-- ====================================================== -->

    <section class="sec" id="jobs" data-xp="90">
        <div class="section-kicker" data-i18n="jobs.kicker">Experience</div>
        <h2 data-i18n="jobs.title">Side quests</h2>
        <p data-i18n="jobs.desc">Paid software automation internship and hands-on work experience.</p>

        <div class="saves">
            <?php foreach ($jobs as $ji => $g): ?>
                <article class="save <?= !empty($g["lock"]) ? "lock" : "" ?>" style="--c:<?= e($g["color"]) ?>">
                    <span class="tag" data-i18n="job.<?= $ji ?>.tag"><?= e($g["tag"]) ?></span>
                    <h3 data-i18n="job.<?= $ji ?>.title"><?= e($g["title"]) ?></h3>
                    <b data-i18n="job.<?= $ji ?>.sub"><?= e($g["sub"]) ?></b>
                    <p data-i18n="job.<?= $ji ?>.text"><?= e($g["text"]) ?></p>
                </article>
            <?php endforeach; ?>
        </div>

        <div class="return-map-wrap">
            <button class="return-map" type="button" data-return-map>
                <span class="return-map-arrow">↟</span>
                <span data-i18n="return.map">Return to World Map</span>
                <small data-i18n="return.job">Choose your next side quest</small>
            </button>
        </div>
    </section>


    <!-- ====================================================== -->
    <!-- TROPHIES -->
    <!-- ====================================================== -->

    <section class="sec" id="trophies" data-xp="110">
        <div class="section-kicker" data-i18n="trophies.kicker">Achievements</div>
        <h2 data-i18n="trophies.title">Trophy case</h2>
        <p data-i18n="trophies.desc">Real achievements unlock as you reach them. Future achievements stay locked.</p>

        <ul class="cab" id="cab">
            <?php foreach ($trophies as $i => $t): ?>
                <li class="tro <?= !empty($t["lock"]) ? "lock" : "" ?>" data-trophy="trophy-<?= $i ?>">
                    <span class="ic"><?= $t["icon"] ?></span>
                    <h3 data-i18n="trophy.<?= $i ?>.title"><?= e($t["title"]) ?></h3>
                    <p data-i18n="trophy.<?= $i ?>.text"><?= e($t["text"]) ?></p>
                </li>
            <?php endforeach; ?>
        </ul>

        <div class="return-map-wrap">
            <button class="return-map" type="button" data-return-map>
                <span class="return-map-arrow">↟</span>
                <span data-i18n="return.map">Return to World Map</span>
                <small data-i18n="return.trophy">Choose your next achievement</small>
            </button>
        </div>
    </section>


    <!-- ====================================================== -->
    <!-- CONTACT -->
    <!-- ====================================================== -->

    <section class="sec" id="contact" data-xp="100">
        <div class="section-kicker" data-i18n="contact.kicker">End of demo</div>
        <h2 data-i18n="contact.title">Join my lobby</h2>
        <p data-i18n="contact.desc">Open to internships, collabs and good conversations about tech. Send me a message.</p>

        <div class="contact-links">
            <a class="contact-pill" href="mailto:<?= e($email) ?>">✉ <?= e($email) ?></a>
            <a class="contact-pill" href="<?= e($linkedin) ?>" target="_blank" rel="noopener">in LinkedIn</a>
            <a class="contact-pill" href="<?= e($github) ?>" target="_blank" rel="noopener">⌘ GitHub</a>
            <span class="contact-pill" data-i18n="contact.location">📍 Tangier, Morocco</span>
        </div>

        <?php if ($note): ?>
            <div class="note <?= $sent ? "ok" : "err" ?>" role="status" data-i18n="<?= e($noteKey) ?>">
                <?= e($note) ?>
            </div>
        <?php endif; ?>

        <form method="post" action="#contact">
            <input name="name" placeholder="Your name" aria-label="Your name" data-i18n-placeholder="form.name" data-i18n-aria-label="form.name" required value="<?= $sent ? "" : e($_POST["name"] ?? "") ?>">
            <input name="email" type="email" placeholder="Your email" aria-label="Your email" data-i18n-placeholder="form.email" data-i18n-aria-label="form.email" required value="<?= $sent ? "" : e($_POST["email"] ?? "") ?>">
            <textarea name="message" rows="4" placeholder="Your message" aria-label="Message" data-i18n-placeholder="form.message" data-i18n-aria-label="form.messageLabel" required><?= $sent ? "" : e($_POST["message"] ?? "") ?></textarea>
            <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
            <button class="btn" type="submit" data-i18n="form.submit">Press start</button>
        </form>

        <div class="return-map-wrap">
            <button class="return-map" type="button" data-return-map>
                <span class="return-map-arrow">↟</span>
                <span data-i18n="return.map">Return to World Map</span>
                <small data-i18n="return.contact">Choose where to explore next</small>
            </button>
        </div>
    </section>

</main>

<footer>
    <span data-i18n="footer.made">Made with HTML, CSS, JavaScript, PHP and one cup of tea.</span>
    <br>
    <small data-i18n="footer.save">Your RPG progress is stored only in this browser.</small>
</footer>




<!-- ========================================================== -->
<!-- PROJECT DIALOG -->
<!-- ========================================================== -->

<dialog id="gd">
    <h2 id="dt"></h2>
    <p><span class="tag" id="dg"></span></p>
    <p id="dq"></p>
    <ul id="dl"></ul>
    <button class="btn" id="dc" data-i18n="dialog.back">Back to the quest log</button>
</dialog>


<!-- ========================================================== -->
<!-- COMMAND PALETTE -->
<!-- ========================================================== -->

<dialog id="pal">
    <input id="q" placeholder="Jump to..." aria-label="Search commands" data-i18n-placeholder="commands.placeholder" data-i18n-aria-label="commands.search" autocomplete="off">
    <ul id="cmds"></ul>
</dialog>

<div id="toast" role="status" aria-live="polite"></div>


<!-- ORIGINAL SIMPLE PIXEL CAT -->

<button class="pcat" id="pcat" aria-label="Pixel cat. Press to make it hop." data-i18n-aria-label="cat.label">
    <span class="say" id="say" aria-hidden="true"></span>
    <span id="sprite"></span>
</button>


<script>
    window.PROJECTS = <?= json_encode($projects, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_AMP | JSON_HEX_QUOT) ?>;
</script>
<script src="script.js"></script>

</body>
</html>
