// ============================================================
// PORTFOLIO RPG ENGINE + ENGLISH / FRENCH / SPANISH
// ============================================================

const $ = (selector) => document.querySelector(selector);
const R = document.documentElement;
const G = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];

const LANGUAGE_KEY = 'portfolio_language';
let currentLanguage = 'en';

// Text that is added dynamically by JavaScript also lives here.
// Any text not listed in French or Spanish falls back to the original English HTML.
const I18N = {
    en: {
        'language.aria': 'Select language',
        'save.saved': 'Progress saved locally', 'save.autoUnavailable': 'Auto-save unavailable',
        'common.unlocked': 'Unlocked', 'common.level': 'Lv {{level}}',
        'reset.confirm': 'Reset your portfolio save and start from Lv 1?',
        'toast.lampOn': 'Lamp on', 'toast.lampOff': 'Lamp off',
        'toast.xp': '+{{amount}} XP — {{reason}}', 'reason.quest': 'Quest explored',
        'reason.area': 'Area discovered', 'reason.map': 'Map location discovered', 'reason.trophy': 'Trophy unlocked',
        'toast.reachProject': 'Reach Lv {{level}} to unlock this quest.',
        'toast.reachMap': 'Reach Lv {{level}} to enter this area.',
        'cat.maxLevel': 'MAX LEVEL!', 'cat.levelUp': 'Level {{level}}!',
        'xp.max': 'MAX', 'xp.maxLevel': 'MAX LEVEL',
        'commands.home': 'Go to home base', 'commands.world': 'Go to world map',
        'commands.saves': 'Go to save files', 'commands.quests': 'Go to quest log',
        'commands.skills': 'Go to skill tree', 'commands.jobs': 'Go to side quests',
        'commands.trophies': 'Go to trophy case', 'commands.contact': 'Go to final boss',
        'commands.lamp': 'Toggle the lamp', 'commands.random': 'Open a random quest', 'commands.reset': 'Reset my save'
    },
    fr: {
        'language.label': 'Langue', 'language.aria': 'Choisir la langue',
        'nav.jump': 'Aller à',
        'hero.playerPrefix': 'Joueuse 1 :',
        'hero.title': 'Étudiante en ingénierie de 3e année, avec une seconde spécialité en gestion.',
        'hero.lead': 'Étudiante en génie logiciel à l’EMSI Tanger et en 3e année de gestion à l’Université Abdelmalek Essaâdi. Je réalise des projets concrets en automatisation, IA, systèmes embarqués et cybersécurité.',
        'hero.stat0': 'Génie logiciel', 'hero.stat1': 'Gestion', 'hero.stat2': 'Cybersécurité', 'hero.stat3': 'Systèmes embarqués', 'hero.stat4': 'Automatisation et IA',
        'hero.openQuests': 'Voir les quêtes', 'hero.downloadCv': 'Télécharger mon CV',
        'profile.label': 'Profil de joueuse', 'profile.constellation': 'Constellation de la joueuse',
        'profile.build': 'CRÉER', 'profile.learn': 'APPRENDRE', 'profile.grow': 'ÉVOLUER',
        'profile.note': 'Une petite carte de mon parcours : créer, continuer à apprendre et évoluer vers le prochain monde.',
        'profile.class': 'Classe', 'profile.engineer': 'Ingénieure logiciel', 'profile.secondaryClass': 'Classe secondaire',
        'profile.specializations': 'Spécialisations', 'profile.specializationList': 'Automatisation · IA · Embarqué · Cybersécurité',
        'profile.nextWorld': 'Prochain monde', 'profile.resetSave': 'Réinitialiser la sauvegarde',
        'save.saved': 'Progression enregistrée sur cet appareil', 'save.autoUnavailable': 'Sauvegarde automatique indisponible',
        'lamp.toggle': 'Allumer ou éteindre la lampe', 'lamp.tap': 'Touchez la lampe',
        'map.kicker': 'Monde ouvert', 'map.title': 'Carte du monde', 'map.hint': 'Touchez un lieu pour vous y déplacer',
        'map.desc': 'Explorez les lieux pour découvrir la personne derrière ce portfolio.',
        'map.home': 'Base principale', 'map.saves': 'Fichiers de sauvegarde', 'map.quests': 'Journal des quêtes',
        'map.skills': 'Arbre de compétences', 'map.jobs': 'Quêtes annexes', 'map.trophies': 'Trophées',
        'map.contact': 'Boss final', 'map.cyber': 'Laboratoire cyber', 'common.unlocked': 'Débloqué', 'common.level': 'Niv. {{level}}',
        'saves.kicker': 'Campagnes', 'saves.title': 'Fichiers de sauvegarde',
        'saves.desc': 'Deux campagnes en cours, et une troisième en préparation.',
        'return.map': 'Retour à la carte du monde', 'return.area': 'Choisissez la prochaine zone',
        'return.quest': 'Choisissez la prochaine quête', 'return.skill': 'Choisissez la prochaine compétence',
        'return.job': 'Choisissez la prochaine quête annexe', 'return.trophy': 'Choisissez le prochain succès',
        'return.contact': 'Choisissez où explorer ensuite',
        'quests.kicker': 'Missions', 'quests.title': 'Journal des quêtes',
        'quests.desc': 'Ouvrez les projets pour en savoir plus. La quête cybersécurité se débloque au niveau 7.',
        'skills.kicker': 'Capacités', 'skills.title': 'Arbre de compétences',
        'skills.desc': 'Les étoiles dorées indiquent les compétences utilisées dans un vrai projet ou emploi.',
        'jobs.kicker': 'Expérience', 'jobs.title': 'Quêtes annexes',
        'jobs.desc': 'Stage rémunéré en automatisation logicielle et expériences professionnelles concrètes.',
        'trophies.kicker': 'Succès', 'trophies.title': 'Vitrine des trophées',
        'trophies.desc': 'Les succès se débloquent au fil de votre progression. Ceux à venir restent verrouillés.',
        'contact.kicker': 'Fin de la démo', 'contact.title': 'Rejoignez mon salon',
        'contact.desc': 'Disponible pour des stages, des collaborations et des discussions autour de la technologie. Envoyez-moi un message.',
        'contact.location': '📍 Tanger, Maroc',
        'form.name': 'Votre nom', 'form.email': 'Votre adresse e-mail', 'form.message': 'Votre message',
        'form.messageLabel': 'Message', 'form.submit': 'Envoyer', 'form.errorRequired': 'Veuillez indiquer votre nom et votre message.',
        'form.errorEmail': 'Cette adresse e-mail ne semble pas valide.', 'form.sent': 'Message envoyé ! Je vous répondrai bientôt ♥',
        'form.errorSend': 'Envoi impossible. Essayez de m’écrire directement par e-mail.',
        'footer.made': 'Créé avec HTML, CSS, JavaScript, PHP et une tasse de thé.',
        'footer.save': 'Votre progression RPG est enregistrée uniquement dans ce navigateur.',
        'dialog.back': 'Retour au journal des quêtes', 'commands.placeholder': 'Aller à…', 'commands.search': 'Rechercher des commandes',
        'cat.label': 'Chat pixel. Appuyez pour le faire sauter.', 'page.title': 'Rim Moutai | Étudiante, créatrice et joueuse',

        'save.0.title': 'EMSI Tanger', 'save.0.sub': 'Cycle d’ingénieur en génie logiciel · 2024 – Présent',
        'save.0.text': 'Étudiante en 3e année de génie logiciel, passionnée par la cybersécurité, les systèmes embarqués, l’automatisation, l’IA, les algorithmes, les bases de données et les réseaux.',
        'save.0.tag': 'En cours',
        'save.1.title': 'Université Abdelmalek Essaâdi', 'save.1.sub': 'Études en gestion (3e année) · Présent',
        'save.1.text': 'Une deuxième campagne en parallèle pour comprendre comment les entreprises fonctionnent et se développent.', 'save.1.tag': 'En cours',
        'save.2.title': 'Prochain monde : États-Unis, 2027', 'save.2.sub': 'Génie logiciel / Informatique',
        'save.2.text': 'Je prévois de poursuivre mes études aux États-Unis. Le TOEFL iBT est déjà validé avec 90/120.', 'save.2.tag': 'En préparation',

        'project.0.title': 'Assistant IA personnel', 'project.0.kind': 'IA et automatisation', 'project.0.tag': 'En cours',
        'project.0.summary': 'Un assistant IA personnel développé en Python pour automatiser les tâches quotidiennes, gérer les informations et expérimenter l’interaction en langage naturel.',
        'project.0.detail.0': 'Conception et développement d’un assistant IA personnel en Python pour automatiser les flux quotidiens et organiser les informations.',
        'project.0.detail.1': 'Expérimentation de l’interaction en langage naturel pour une assistance pratique au quotidien.',
        'project.0.detail.2': 'Exploration d’une architecture modulaire pour intégrer des scripts locaux, des API et des workflows personnalisés.',
        'project.0.detail.3': 'Période : 2026 – Présent.',
        'project.1.title': 'Robot suiveur de ligne Arduino', 'project.1.kind': 'Systèmes embarqués', 'project.1.tag': 'Terminé',
        'project.1.summary': 'Un robot autonome Arduino (2026) capable de détecter et suivre un parcours grâce à des capteurs infrarouges et un contrôle moteur en temps réel.',
        'project.1.detail.0': 'Matériel : Arduino Uno, capteurs de ligne IR, pilote moteur L298N, deux moteurs CC, batterie 7,4 V.',
        'project.1.detail.1': 'Logiciel : Arduino C++, seuils des capteurs avec analogRead(), retour en temps réel et commande des moteurs par PWM.',
        'project.1.detail.2': 'Étalonnage des capteurs avec les potentiomètres et équilibrage des deux moteurs pour un suivi stable.',
        'project.1.detail.3': 'Ma contribution au projet de groupe : intégration des capteurs, méthodologie et explication du code.',
        'project.1.detail.4': 'Rapport : problème, objectif, méthodologie, composants, câblage, code, coût, conclusion et perspectives.',
        'project.2.title': 'Ce portfolio', 'project.2.kind': 'Développement web', 'project.2.tag': 'Terminé',
        'project.2.summary': 'Le site que vous consultez, conçu comme un jeu.',
        'project.2.detail.0': 'HTML et CSS pour le design, JavaScript pour la lampe, la progression RPG, la navigation des quêtes, les fenêtres de projet, les trophées et le compagnon pixelisé.',
        'project.2.detail.1': 'Les tableaux PHP stockent mes données et génèrent les différentes sections.',
        'project.2.detail.2': 'Un formulaire de contact PHP qui valide et envoie les messages.',
        'project.2.detail.3': 'La progression du joueur est enregistrée localement dans le navigateur.',
        'project.3.title': 'Site web pour l’entreprise de sacs en papier', 'project.3.kind': 'Web et marketing numérique', 'project.3.tag': 'Prochaine quête',
        'project.3.summary': 'Un site web et une présence en ligne pour une entreprise familiale qui fabrique des sacs de courses en papier personnalisés.',
        'project.3.detail.0': 'Présenter les produits et faciliter les demandes des clients afin d’éviter de répéter les mêmes réponses sur WhatsApp.',
        'project.3.detail.1': 'Promouvoir l’entreprise sur Instagram.',
        'project.3.detail.2': 'Combiner développement web, marketing numérique et gestion dans une vraie entreprise.',
        'project.3.detail.3': 'État : en préparation.',
        'project.4.title': 'Laboratoire de cybersécurité', 'project.4.kind': 'Cybersécurité', 'project.4.tag': 'Verrouillé',
        'project.4.summary': 'Un futur laboratoire pour documenter des exercices pratiques et des expériences en cybersécurité.',
        'project.4.detail.0': 'Condition de déblocage : atteindre le niveau 7.', 'project.4.detail.1': 'État : future quête.',

        'skill.group.0': 'Programmation', 'skill.group.1': 'Web', 'skill.group.2': 'Informatique',
        'skill.group.3': 'Technologies émergentes', 'skill.group.4': 'Outils et systèmes', 'skill.group.5': 'Matériel',
        'skill.group.6': 'Entreprise', 'skill.group.7': 'Compétences humaines', 'skill.group.8': 'Langues',
        'skill.2.built.0': '★ Programmation orientée objet', 'skill.2.built.1': '★ Algorithmes', 'skill.2.built.2': '★ Structures de données',
        'skill.2.item.1': 'Systèmes d’exploitation', 'skill.2.item.2': 'Réseaux', 'skill.2.item.3': 'Génie logiciel',
        'skill.3.built.0': '★ Automatisation de workflows', 'skill.3.built.1': '★ Développement IA', 'skill.3.built.2': '★ Cybersécurité',
        'skill.3.item.0': 'Cloud computing', 'skill.3.item.1': 'DevOps',
        'skill.5.built.0': '★ Arduino', 'skill.5.built.1': '★ Capteurs infrarouges', 'skill.5.built.2': '★ Commande moteur (L298N)', 'skill.5.built.3': '★ Systèmes embarqués', 'skill.5.built.4': '★ Prototypage électronique',
        'skill.6.built.0': '★ Ventes', 'skill.6.built.1': '★ Relation client', 'skill.6.built.2': '★ Opérations commerciales',
        'skill.6.item.0': 'Gestion', 'skill.6.item.1': 'Marketing numérique',
        'skill.7.built.0': '★ Travail en équipe', 'skill.7.built.1': '★ Adaptabilité', 'skill.7.built.2': '★ Gestion du temps', 'skill.7.built.3': '★ Étudier tout en travaillant', 'skill.7.built.4': '★ Résolution de problèmes',
        'skill.7.item.0': 'Communication',
        'skill.8.built.0': '★ Arabe (Langue maternelle)', 'skill.8.built.1': '★ Français (Courant)', 'skill.8.built.2': '★ Anglais (Courant · TOEFL 90/120)',

        'job.0.title': 'Stagiaire en automatisation logicielle', 'job.0.sub': 'Startup en phase d’amorçage · Tanger, Maroc (Été 2026)',
        'job.0.text': 'Conception et mise en place de scripts Python d’automatisation pour la saisie de données, l’organisation de fichiers et le reporting interne. Automatisation de l’extraction planifiée de données et des alertes e-mail en collaboration directe avec les fondateurs.', 'job.0.tag': 'Stage rémunéré',
        'job.1.title': 'Opératrice de production et ventes', 'job.1.sub': 'Entreprise familiale de sacs en papier · Tanger (Étés, depuis mes 15 ans)',
        'job.1.text': 'Participation à la production de sacs en papier et carton personnalisés dans un environnement dynamique, en collaboration avec les équipes de production et de vente pour atteindre les objectifs quotidiens.', 'job.1.tag': 'En cours',
        'job.2.title': 'Télémarketing / Conseillère pédagogique', 'job.2.sub': 'Poste en contact avec la clientèle · Emploi d’été',
        'job.2.text': 'Accompagnement de futurs étudiants et réponses claires aux questions sur les programmes, renforçant mes compétences de communication et de conseil en lien avec mes études en gestion.', 'job.2.tag': 'Expérience',

        'trophy.0.title': 'Stagiaire en automatisation logicielle', 'trophy.0.text': 'Stage rémunéré réalisé en automatisation de workflows Python (Été 2026)',
        'trophy.1.title': 'Cybersecurity Fundamentals', 'trophy.1.text': 'Certification EMSI Training · 2025',
        'trophy.2.title': 'The Unix Workbench', 'trophy.2.text': 'Certification Coursera · Novembre 2026',
        'trophy.3.title': 'POO en C++', 'trophy.3.text': 'Certification Coursera · Introduction à la programmation orientée objet (Nov. 2026)',
        'trophy.4.title': 'Interactivity with JavaScript', 'trophy.4.text': 'Certification Coursera · Novembre 2026',
        'trophy.5.title': 'TOEFL iBT 90/120', 'trophy.5.text': 'Score d’anglais courant pour mon projet d’études aux États-Unis',
        'trophy.6.title': 'Hackathon Arduino & AI House 2025', 'trophy.6.text': 'Collaboration en temps limité pour prototyper des solutions matérielles et IA',
        'trophy.7.title': 'Robot opérationnel', 'trophy.7.text': 'Création d’un robot autonome Arduino suiveur de ligne (2026)',
        'trophy.8.title': 'Co-coordinatrice EDSC', 'trophy.8.text': 'Co-coordination des activités, événements et initiatives d’équipe du club',
        'trophy.9.title': 'Membre InnovxTech', 'trophy.9.text': 'Participation aux ateliers tech, à l’apprentissage entre pairs et aux événements d’innovation',
        'trophy.10.title': 'Lions Clubs International', 'trophy.10.text': 'Première année d’adhésion',
        'trophy.11.title': 'Prochain monde : États-Unis 2027', 'trophy.11.text': 'Se débloque au début du chapitre américain',

        'reset.confirm': 'Réinitialiser la sauvegarde du portfolio et recommencer au niveau 1 ?',
        'toast.lampOn': 'Lampe allumée', 'toast.lampOff': 'Lampe éteinte',
        'toast.xp': '+{{amount}} XP — {{reason}}', 'reason.quest': 'Quête explorée', 'reason.area': 'Zone découverte',
        'reason.map': 'Lieu découvert sur la carte', 'reason.trophy': 'Trophée débloqué',
        'toast.reachProject': 'Atteignez le niveau {{level}} pour débloquer cette quête.',
        'toast.reachMap': 'Atteignez le niveau {{level}} pour accéder à cette zone.',
        'cat.maxLevel': 'NIVEAU MAX !', 'cat.levelUp': 'Niveau {{level}} !',
        'xp.max': 'MAX', 'xp.maxLevel': 'NIVEAU MAX',
        'commands.home': 'Aller à la base principale', 'commands.world': 'Aller à la carte du monde',
        'commands.saves': 'Aller aux fichiers de sauvegarde', 'commands.quests': 'Aller au journal des quêtes',
        'commands.skills': 'Aller à l’arbre de compétences', 'commands.jobs': 'Aller aux quêtes annexes',
        'commands.trophies': 'Aller aux trophées', 'commands.contact': 'Aller au boss final',
        'commands.lamp': 'Allumer ou éteindre la lampe', 'commands.random': 'Ouvrir une quête au hasard', 'commands.reset': 'Réinitialiser ma sauvegarde'
    },
    es: {
        'language.label': 'Idioma', 'language.aria': 'Elegir idioma',
        'nav.jump': 'Ir a',
        'hero.playerPrefix': 'Jugadora 1:',
        'hero.title': 'Estudiante de ingeniería de tercer año con una especialidad secundaria en gestión.',
        'hero.lead': 'Estudiante de ingeniería de software en EMSI Tánger y de 3.er año de gestión en la Universidad Abdelmalek Essaâdi. Desarrollo proyectos prácticos en automatización, IA, sistemas embebidos y ciberseguridad.',
        'hero.stat0': 'Ingeniería de software', 'hero.stat1': 'Gestión', 'hero.stat2': 'Ciberseguridad', 'hero.stat3': 'Sistemas embebidos', 'hero.stat4': 'Automatización e IA',
        'hero.openQuests': 'Ver misiones', 'hero.downloadCv': 'Descargar mi CV',
        'profile.label': 'Perfil de jugadora', 'profile.constellation': 'Constelación de la jugadora',
        'profile.build': 'CREAR', 'profile.learn': 'APRENDER', 'profile.grow': 'CRECER',
        'profile.note': 'Un pequeño mapa de mi camino: crear, seguir aprendiendo y crecer hacia el próximo mundo.',
        'profile.class': 'Clase', 'profile.engineer': 'Ingeniera de software', 'profile.secondaryClass': 'Clase secundaria',
        'profile.specializations': 'Especializaciones', 'profile.specializationList': 'Automatización · IA · Embebidos · Ciberseguridad',
        'profile.nextWorld': 'Próximo mundo', 'profile.resetSave': 'Reiniciar partida',
        'save.saved': 'Progreso guardado en este dispositivo', 'save.autoUnavailable': 'Guardado automático no disponible',
        'lamp.toggle': 'Encender o apagar la lámpara', 'lamp.tap': 'Toca la lámpara',
        'map.kicker': 'Mundo abierto', 'map.title': 'Mapa del mundo', 'map.hint': 'Toca una ubicación para viajar rápidamente',
        'map.desc': 'Explora ubicaciones para descubrir a la persona detrás de este portfolio.',
        'map.home': 'Base principal', 'map.saves': 'Partidas guardadas', 'map.quests': 'Registro de misiones',
        'map.skills': 'Árbol de habilidades', 'map.jobs': 'Misiones secundarias', 'map.trophies': 'Vitrina de trofeos',
        'map.contact': 'Jefe final', 'map.cyber': 'Laboratorio de ciberseguridad', 'common.unlocked': 'Desbloqueado', 'common.level': 'Nv. {{level}}',
        'saves.kicker': 'Campañas', 'saves.title': 'Partidas guardadas',
        'saves.desc': 'Dos campañas en marcha y una tercera en preparación.',
        'return.map': 'Volver al mapa del mundo', 'return.area': 'Elige la próxima zona',
        'return.quest': 'Elige la próxima misión', 'return.skill': 'Elige la próxima habilidad',
        'return.job': 'Elige la próxima misión secundaria', 'return.trophy': 'Elige el próximo logro',
        'return.contact': 'Elige dónde explorar después',
        'quests.kicker': 'Misiones', 'quests.title': 'Registro de misiones',
        'quests.desc': 'Abre los proyectos para ver los detalles. La misión de ciberseguridad se desbloquea en el nivel 7.',
        'skills.kicker': 'Habilidades', 'skills.title': 'Árbol de habilidades',
        'skills.desc': 'Las estrellas doradas indican habilidades que he utilizado en un proyecto o trabajo real.',
        'jobs.kicker': 'Experiencia', 'jobs.title': 'Misiones secundarias',
        'jobs.desc': 'Prácticas remuneradas en automatización de software y experiencia laboral práctica.',
        'trophies.kicker': 'Logros', 'trophies.title': 'Vitrina de trofeos',
        'trophies.desc': 'Los logros se desbloquean a medida que avanzas. Los futuros permanecen bloqueados.',
        'contact.kicker': 'Fin de la demo', 'contact.title': 'Únete a mi sala',
        'contact.desc': 'Disponible para prácticas, colaboraciones y buenas conversaciones sobre tecnología. Envíame un mensaje.',
        'contact.location': '📍 Tánger, Marruecos',
        'form.name': 'Tu nombre', 'form.email': 'Tu correo electrónico', 'form.message': 'Tu mensaje',
        'form.messageLabel': 'Mensaje', 'form.submit': 'Enviar', 'form.errorRequired': 'Escribe tu nombre y tu mensaje.',
        'form.errorEmail': 'Ese correo electrónico no parece válido.', 'form.sent': '¡Enviado! Te responderé pronto ♥',
        'form.errorSend': 'No se pudo enviar. Intenta escribirme directamente por correo electrónico.',
        'footer.made': 'Hecho con HTML, CSS, JavaScript, PHP y una taza de té.',
        'footer.save': 'Tu progreso RPG se guarda únicamente en este navegador.',
        'dialog.back': 'Volver al registro de misiones', 'commands.placeholder': 'Ir a…', 'commands.search': 'Buscar comandos',
        'cat.label': 'Gato pixelado. Pulsa para hacerlo saltar.', 'page.title': 'Rim Moutai | Estudiante, creadora y jugadora',

        'save.0.title': 'EMSI Tánger', 'save.0.sub': 'Ciclo de ingeniería en ingeniería de software · 2024 – Actualidad',
        'save.0.text': 'Estudiante de 3.er año de ingeniería de software enfocada en ciberseguridad, sistemas embebidos, automatización, desarrollo de IA, algoritmos, bases de datos y redes.', 'save.0.tag': 'En curso',
        'save.1.title': 'Universidad Abdelmalek Essaâdi', 'save.1.sub': 'Estudios de gestión (3.er año) · Actualidad',
        'save.1.text': 'Una segunda campaña en paralelo para aprender cómo funcionan y crecen realmente las empresas.', 'save.1.tag': 'En curso',
        'save.2.title': 'Próximo mundo: EE. UU., 2027', 'save.2.sub': 'Ingeniería de software / Informática',
        'save.2.text': 'Planeo continuar mis estudios en Estados Unidos. Ya tengo 90/120 en el TOEFL iBT.', 'save.2.tag': 'En preparación',

        'project.0.title': 'Asistente personal de IA', 'project.0.kind': 'IA y automatización', 'project.0.tag': 'En curso',
        'project.0.summary': 'Un asistente personal de IA en Python para automatizar tareas diarias, gestionar información y experimentar con interacción en lenguaje natural.',
        'project.0.detail.0': 'Diseño y desarrollo de un asistente personal de IA en Python para automatizar flujos cotidianos y organizar información.',
        'project.0.detail.1': 'Experimentación con interacción en lenguaje natural para una asistencia práctica en el día a día.',
        'project.0.detail.2': 'Exploración de una arquitectura modular para integrar scripts locales, APIs y flujos personalizados.',
        'project.0.detail.3': 'Período: 2026 – Actualidad.',
        'project.1.title': 'Robot seguidor de línea Arduino', 'project.1.kind': 'Sistemas embebidos', 'project.1.tag': 'Completado',
        'project.1.summary': 'Un robot autónomo Arduino (2026) que detecta y sigue un recorrido con sensores infrarrojos y control de motores en tiempo real.',
        'project.1.detail.0': 'Hardware: Arduino Uno, sensores de línea IR, controlador de motores L298N, dos motores CC y batería de 7,4 V.',
        'project.1.detail.1': 'Software: Arduino C++, umbrales de sensores con analogRead(), respuesta en tiempo real y control de motores mediante PWM.',
        'project.1.detail.2': 'Calibración de los sensores con potenciómetros y ajuste del equilibrio entre los dos motores.',
        'project.1.detail.3': 'Mi parte del proyecto grupal: integración de sensores, metodología y explicación del código.',
        'project.1.detail.4': 'Informe: problema, objetivo, metodología, componentes, cableado, código, coste, conclusión y mejoras futuras.',
        'project.2.title': 'Este portfolio', 'project.2.kind': 'Desarrollo web', 'project.2.tag': 'Completado',
        'project.2.summary': 'El sitio que estás viendo, creado como si fuera un videojuego.',
        'project.2.detail.0': 'HTML y CSS para el diseño; JavaScript para la lámpara, la progresión RPG, la navegación por misiones, las ventanas de proyectos, los trofeos y el compañero pixelado.',
        'project.2.detail.1': 'Los arrays de PHP guardan mis datos y generan cada sección.',
        'project.2.detail.2': 'Un formulario de contacto PHP que valida y envía mensajes.',
        'project.2.detail.3': 'El progreso se guarda localmente en el navegador.',
        'project.3.title': 'Sitio web para el negocio de bolsas de papel', 'project.3.kind': 'Web y marketing digital', 'project.3.tag': 'Próxima misión',
        'project.3.summary': 'Un sitio web y presencia digital para una empresa familiar que fabrica bolsas de papel personalizadas.',
        'project.3.detail.0': 'Mostrar productos y facilitar las consultas para no repetir siempre las mismas respuestas por WhatsApp.',
        'project.3.detail.1': 'Promocionar el negocio en Instagram.',
        'project.3.detail.2': 'Combinar desarrollo web, marketing digital y gestión en una empresa real.',
        'project.3.detail.3': 'Estado: en planificación.',
        'project.4.title': 'Laboratorio de ciberseguridad', 'project.4.kind': 'Ciberseguridad', 'project.4.tag': 'Bloqueado',
        'project.4.summary': 'Un futuro laboratorio para documentar ejercicios prácticos y experimentos de ciberseguridad.',
        'project.4.detail.0': 'Requisito para desbloquear: alcanzar el nivel 7.', 'project.4.detail.1': 'Estado: misión futura.',

        'skill.group.0': 'Programación', 'skill.group.1': 'Web', 'skill.group.2': 'Informática',
        'skill.group.3': 'Tecnologías emergentes', 'skill.group.4': 'Herramientas y sistemas', 'skill.group.5': 'Hardware',
        'skill.group.6': 'Empresa', 'skill.group.7': 'Habilidades personales', 'skill.group.8': 'Idiomas',
        'skill.2.built.0': '★ Programación orientada a objetos', 'skill.2.built.1': '★ Algoritmos', 'skill.2.built.2': '★ Estructuras de datos',
        'skill.2.item.1': 'Sistemas operativos', 'skill.2.item.2': 'Redes', 'skill.2.item.3': 'Ingeniería de software',
        'skill.3.built.0': '★ Automatización de flujos', 'skill.3.built.1': '★ Desarrollo de IA', 'skill.3.built.2': '★ Ciberseguridad',
        'skill.3.item.0': 'Computación en la nube', 'skill.3.item.1': 'DevOps',
        'skill.5.built.0': '★ Arduino', 'skill.5.built.1': '★ Sensores infrarrojos', 'skill.5.built.2': '★ Control de motores (L298N)', 'skill.5.built.3': '★ Sistemas embebidos', 'skill.5.built.4': '★ Prototipado electrónico',
        'skill.6.built.0': '★ Ventas', 'skill.6.built.1': '★ Atención al cliente', 'skill.6.built.2': '★ Operaciones comerciales',
        'skill.6.item.0': 'Gestión', 'skill.6.item.1': 'Marketing digital',
        'skill.7.built.0': '★ Trabajo en equipo', 'skill.7.built.1': '★ Adaptabilidad', 'skill.7.built.2': '★ Gestión del tiempo', 'skill.7.built.3': '★ Trabajar mientras estudio', 'skill.7.built.4': '★ Resolución de problemas',
        'skill.7.item.0': 'Comunicación',
        'skill.8.built.0': '★ Árabe (Nativo)', 'skill.8.built.1': '★ Francés (Fluido)', 'skill.8.built.2': '★ Inglés (Fluido · TOEFL 90/120)',

        'job.0.title': 'Practicante de automatización de software', 'job.0.sub': 'Startup en etapa temprana · Tánger, Marruecos (Verano 2026)',
        'job.0.text': 'Diseño e implementación de scripts de automatización en Python para entrada de datos, organización de archivos e informes internos. Automatización de extracción programada de datos y alertas por correo colaborando directamente con los fundadores.', 'job.0.tag': 'Prácticas remuneradas',
        'job.1.title': 'Operadora de producción y ventas', 'job.1.sub': 'Empresa familiar de bolsas de papel · Tánger (Veranos, desde los 15 años)',
        'job.1.text': 'Participación en la producción de bolsas de papel y cartón personalizadas en un entorno dinámico, colaborando con producción y ventas para cumplir objetivos diarios.', 'job.1.tag': 'En curso',
        'job.2.title': 'Telemarketing / Asesora académica', 'job.2.sub': 'Puesto de atención al cliente · Trabajo de verano',
        'job.2.text': 'Orientación a futuros estudiantes y resolución clara de dudas sobre programas académicos, fortaleciendo habilidades de comunicación que complementan mis estudios de gestión.', 'job.2.tag': 'Experiencia',

        'trophy.0.title': 'Practicante de automatización de software', 'trophy.0.text': 'Prácticas remuneradas creando flujos de automatización en Python (Verano 2026)',
        'trophy.1.title': 'Cybersecurity Fundamentals', 'trophy.1.text': 'Certificación de EMSI Training · 2025',
        'trophy.2.title': 'The Unix Workbench', 'trophy.2.text': 'Certificación de Coursera · Noviembre 2026',
        'trophy.3.title': 'POO en C++', 'trophy.3.text': 'Certificación de Coursera · Introduction à la programmation orientée objet (Nov. 2026)',
        'trophy.4.title': 'Interactivity with JavaScript', 'trophy.4.text': 'Certificación de Coursera · Noviembre 2026',
        'trophy.5.title': 'TOEFL iBT 90/120', 'trophy.5.text': 'Nivel de inglés fluido para mis planes de estudiar en Estados Unidos',
        'trophy.6.title': 'Hackathon Arduino & AI House 2025', 'trophy.6.text': 'Colaboración en equipo contrarreloj para prototipar soluciones de hardware e IA',
        'trophy.7.title': 'Robot en funcionamiento', 'trophy.7.text': 'Construcción de un robot autónomo Arduino seguidor de línea (2026)',
        'trophy.8.title': 'Co-coordinadora de EDSC', 'trophy.8.text': 'Co-coordinación de actividades, eventos e iniciativas del club',
        'trophy.9.title': 'Miembro de InnovxTech', 'trophy.9.text': 'Participación en talleres tecnológicos, aprendizaje entre pares y eventos de innovación',
        'trophy.10.title': 'Lions Clubs International', 'trophy.10.text': 'Primer año como miembro',
        'trophy.11.title': 'Próximo mundo: EE. UU. 2027', 'trophy.11.text': 'Se desbloquea cuando comience la etapa en Estados Unidos',

        'reset.confirm': '¿Reiniciar la partida del portfolio y empezar desde el nivel 1?',
        'toast.lampOn': 'Lámpara encendida', 'toast.lampOff': 'Lámpara apagada',
        'toast.xp': '+{{amount}} XP — {{reason}}', 'reason.quest': 'Misión explorada', 'reason.area': 'Zona descubierta',
        'reason.map': 'Ubicación descubierta en el mapa', 'reason.trophy': 'Trofeo desbloqueado',
        'toast.reachProject': 'Alcanza el nivel {{level}} para desbloquear esta misión.',
        'toast.reachMap': 'Alcanza el nivel {{level}} para entrar en esta zona.',
        'cat.maxLevel': '¡NIVEL MÁXIMO!', 'cat.levelUp': '¡Nivel {{level}}!',
        'xp.max': 'MÁX.', 'xp.maxLevel': 'NIVEL MÁXIMO',
        'commands.home': 'Ir a la base principal', 'commands.world': 'Ir al mapa del mundo',
        'commands.saves': 'Ir a las partidas guardadas', 'commands.quests': 'Ir al registro de misiones',
        'commands.skills': 'Ir al árbol de habilidades', 'commands.jobs': 'Ir a las misiones secundarias',
        'commands.trophies': 'Ir a los trofeos', 'commands.contact': 'Ir al jefe final',
        'commands.lamp': 'Encender o apagar la lámpara', 'commands.random': 'Abrir una misión aleatoria', 'commands.reset': 'Reiniciar mi partida'
    }
};

function t(key, fallback = null) {
    const dictionary = I18N[currentLanguage] || {};
    return dictionary[key] ?? (fallback === null ? key : fallback);
}

function interpolate(value, values = {}) {
    return String(value).replace(/\{\{(\w+)\}\}/g, (_, key) => values[key] ?? '');
}

function applyLanguage(language = currentLanguage) {
    currentLanguage = ['en', 'fr', 'es'].includes(language) ? language : 'en';

    // Save the original English copy once so switching back to English is exact.
    document.querySelectorAll('[data-i18n]').forEach((element) => {
        if (!Object.prototype.hasOwnProperty.call(element.dataset, 'i18nDefault')) {
            element.dataset.i18nDefault = element.textContent.trim();
        }
        const key = element.dataset.i18n;
        element.textContent = t(key, element.dataset.i18nDefault) || element.dataset.i18nDefault;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
        const key = element.dataset.i18nPlaceholder;
        if (!element.dataset.i18nPlaceholderDefault) element.dataset.i18nPlaceholderDefault = element.getAttribute('placeholder') || '';
        element.setAttribute('placeholder', currentLanguage === 'en'
            ? element.dataset.i18nPlaceholderDefault
            : t(key, element.dataset.i18nPlaceholderDefault));
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
        const key = element.dataset.i18nAriaLabel;
        if (!element.dataset.i18nAriaDefault) element.dataset.i18nAriaDefault = element.getAttribute('aria-label') || '';
        element.setAttribute('aria-label', currentLanguage === 'en'
            ? element.dataset.i18nAriaDefault
            : t(key, element.dataset.i18nAriaDefault));
    });

    document.documentElement.lang = currentLanguage;
    document.title = currentLanguage === 'en'
        ? 'Rim Moutai | Student, builder, player one'
        : t('page.title', 'Rim Moutai | Student, builder, player one');

    const languageSwitcher = $('#languageSwitcher');
    if (languageSwitcher) languageSwitcher.value = currentLanguage;

    try {
        localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    } catch (error) {
        // Language switching still works for this visit if storage is unavailable.
    }

    // These functions refresh text that depends on the current game state.
    if (typeof updateHUD === 'function') updateHUD();
    if (typeof updateWorldMap === 'function') updateWorldMap();
    if (typeof updateLockedProjects === 'function') updateLockedProjects();
    if (typeof refreshOpenProjectDialog === 'function') refreshOpenProjectDialog();
    if (typeof drawCommands === 'function' && typeof commandList !== 'undefined') drawCommands();
}

const languageSwitcher = $('#languageSwitcher');
if (languageSwitcher) {
    languageSwitcher.addEventListener('change', (event) => applyLanguage(event.target.value));
}

try {
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
    if (savedLanguage) currentLanguage = savedLanguage;
} catch (error) {
    currentLanguage = 'en';
}


// ============================================================
// SAVE SYSTEM
// ============================================================

const SAVE_KEY = 'portfolio_rpg_save_v4';

const LEVELS = [
    0,      // Lv 1
    80,     // Lv 2
    220,    // Lv 3
    420,    // Lv 4
    700,    // Lv 5
    1050,   // Lv 6
    1450,   // Lv 7
    1850,   // Lv 8
    2300,   // Lv 9
    2600    // Lv 10
];

const MAX_LEVEL = 10;
const MAX_XP = LEVELS[MAX_LEVEL - 1];

const DEFAULT_SAVE = {
    xp: 0,
    seenSections: {},
    openedProjects: {},
    visitedMap: {},
    trophies: {}
};

function freshSave() {
    return JSON.parse(JSON.stringify(DEFAULT_SAVE));
}

function loadSave() {
    try {
        const raw = localStorage.getItem(SAVE_KEY);

        if (!raw) return freshSave();

        const parsed = JSON.parse(raw);

        return {
            ...freshSave(),
            ...parsed,
            xp: Number(parsed.xp) || 0,
            seenSections: parsed.seenSections || {},
            openedProjects: parsed.openedProjects || {},
            visitedMap: parsed.visitedMap || {},
            trophies: parsed.trophies || {}
        };
    } catch (error) {
        return freshSave();
    }
}

let save = loadSave();

function saveGame() {
    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(save));
        updateSaveStatus('save.saved');
    } catch (error) {
        updateSaveStatus('save.autoUnavailable');
    }
}

function resetGame() {
    if (!window.confirm(t('reset.confirm', 'Reset your portfolio save and start from Lv 1?'))) {
        return;
    }

    localStorage.removeItem(SAVE_KEY);
    save = freshSave();
    saveGame();
    window.location.reload();
}


// ============================================================
// LEVEL CALCULATIONS
// ============================================================

function getLevel(xp = save.xp) {
    let level = 1;

    for (let i = 0; i < LEVELS.length; i++) {
        if (xp >= LEVELS[i]) level = i + 1;
    }

    return Math.min(level, MAX_LEVEL);
}

function xpRange(level) {
    if (level >= MAX_LEVEL) {
        return {
            current: MAX_XP,
            next: MAX_XP
        };
    }

    return {
        current: LEVELS[level - 1],
        next: LEVELS[level]
    };
}

function levelProgress(level = getLevel()) {
    if (level >= MAX_LEVEL) return 100;

    const range = xpRange(level);
    const amount = range.next - range.current;

    return Math.min(
        100,
        Math.max(
            0,
            ((save.xp - range.current) / amount) * 100
        )
    );
}

function updateHUD() {
    const level = getLevel();
    const progress = levelProgress(level);
    const range = xpRange(level);

    $('#lv').textContent = `Lv ${level}`;
    $('#xpb').style.width = `${progress}%`;

    $('#xplabel').textContent = level >= MAX_LEVEL
        ? `${save.xp} XP • ${t('xp.max', 'MAX')}`
        : `${save.xp} / ${range.next} XP`;

    $('#profileLevel').textContent = `Lv ${level}`;
    $('#profileXp').textContent = level >= MAX_LEVEL
        ? `${save.xp} XP • ${t('xp.maxLevel', 'MAX LEVEL')}`
        : `${save.xp} / ${range.next} XP`;
    $('#profileBar').style.width = `${progress}%`;
}


// ============================================================
// TOAST / SAVE STATUS
// ============================================================

let toastTimer;

function toast(message) {
    const element = $('#toast');
    if (!element) return;

    element.textContent = message;
    element.classList.add('on');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        element.classList.remove('on');
    }, 2200);
}

function updateSaveStatus(key) {
    const element = $('#saveStatus');
    if (!element) return;
    element.dataset.i18n = key;
    element.textContent = t(key, key === 'save.autoUnavailable' ? 'Auto-save unavailable' : 'Progress saved locally');
}


// ============================================================
// XP REWARDS
// ============================================================

function awardXP(amount, reasonKey) {
    if (!Number.isFinite(amount) || amount <= 0) return;

    const oldLevel = getLevel();

    save.xp = Math.min(MAX_XP, save.xp + amount);

    const newLevel = getLevel();

    saveGame();
    updateHUD();
    updateWorldMap();
    updateLockedProjects();

    toast(interpolate(t('toast.xp', '+{{amount}} XP — {{reason}}'), {
        amount,
        reason: t(reasonKey, reasonKey)
    }));

    if (newLevel > oldLevel) {
        for (let level = oldLevel + 1; level <= newLevel; level++) {
            levelUp(level);
        }
    }
}


// ============================================================
// THEME / LAMP
// ============================================================

try {
    const theme = localStorage.getItem('portfolio_theme');
    if (theme) R.dataset.theme = theme;
} catch (error) {}

function lamp() {
    const dark = getComputedStyle(R)
        .getPropertyValue('--cone')
        .trim() === '1';

    const nextTheme = dark ? 'light' : 'dark';

    R.dataset.theme = nextTheme;

    try {
        localStorage.setItem('portfolio_theme', nextTheme);
    } catch (error) {}

    toast(nextTheme === 'dark' ? t('toast.lampOn', 'Lamp on') : t('toast.lampOff', 'Lamp off'));
}

$('#lamp').addEventListener('click', lamp);


// ============================================================
// PROJECTS / QUESTS
// ============================================================

const shelf = $('#shelf');
let activeProjectIndex = null;

function projectUnlocked(project) {
    return getLevel() >= Number(project.minLevel || 1);
}

function openGame(index) {
    const project = G[index];
    if (!project) return;

    if (!projectUnlocked(project)) {
        const required = Number(project.minLevel || 1);
        const message = interpolate(t('toast.reachProject', 'Reach Lv {{level}} to unlock this quest.'), { level: required });
        talk(message);
        toast(message);
        return;
    }

    activeProjectIndex = index;
    const translated = (field, fallback = '') => t(`project.${index}.${field}`, fallback);
    $('#dt').textContent = translated('title', project.title);
    $('#dg').textContent = translated('tag', project.tag || 'Quest');
    $('#dq').textContent = translated('summary', project.summary || '');

    $('#dl').replaceChildren(
        ...(project.details || []).map((detail, detailIndex) => {
            const item = document.createElement('li');
            item.textContent = translated(`detail.${detailIndex}`, detail);
            return item;
        })
    );

    $('#gd').showModal();

    if (!save.openedProjects[index]) {
        save.openedProjects[index] = true;
        awardXP(100, 'reason.quest');
    }
}

shelf.addEventListener('click', (event) => {
    const card = event.target.closest('.cart');
    if (!card) return;
    openGame(Number(card.dataset.i));
});

shelf.addEventListener('pointermove', (event) => {
    const card = event.target.closest('.cart');

    if (!card || card.classList.contains('locked')) return;

    const box = card.getBoundingClientRect();

    card.style.setProperty(
        '--ry',
        `${((event.clientX - box.left) / box.width - 0.5) * 16}deg`
    );

    card.style.setProperty(
        '--rx',
        `${((event.clientY - box.top) / box.height - 0.5) * -16}deg`
    );
});

shelf.addEventListener('pointerout', (event) => {
    const card = event.target.closest('.cart');
    if (!card) return;

    card.style.removeProperty('--rx');
    card.style.removeProperty('--ry');
});

$('#dc').addEventListener('click', () => $('#gd').close());

function refreshOpenProjectDialog() {
    if (activeProjectIndex === null || !$('#gd')?.open) return;
    const project = G[activeProjectIndex];
    if (!project) return;

    const translated = (field, fallback = '') => t(`project.${activeProjectIndex}.${field}`, fallback);
    $('#dt').textContent = translated('title', project.title);
    $('#dg').textContent = translated('tag', project.tag || 'Quest');
    $('#dq').textContent = translated('summary', project.summary || '');
    $('#dl').replaceChildren(
        ...(project.details || []).map((detail, detailIndex) => {
            const item = document.createElement('li');
            item.textContent = translated(`detail.${detailIndex}`, detail);
            return item;
        })
    );
}

function updateLockedProjects() {
    document.querySelectorAll('.cart[data-min-level]').forEach((card) => {
        const required = Number(card.dataset.minLevel || 1);
        if (required <= 1) return;

        const unlocked = getLevel() >= required;
        const badge = card.querySelector('em');

        card.classList.toggle('locked', !unlocked);
        card.setAttribute('aria-disabled', unlocked ? 'false' : 'true');

        if (badge) {
            if (unlocked) {
                badge.textContent = t('common.unlocked', 'Unlocked');
                badge.classList.remove('lock-badge');
            } else {
                badge.textContent = interpolate(t('common.level', 'Lv {{level}}'), { level: required });
                badge.classList.add('lock-badge');
            }
        }
    });
}


// ============================================================
// SECTION EXPLORATION XP
// ============================================================

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const section = entry.target;
            const key = section.id;
            const amount = Number(section.dataset.xp || 0);

            if (!key || save.seenSections[key]) return;

            save.seenSections[key] = true;
            saveGame();
            awardXP(amount, 'reason.area');
        });
    },
    { threshold: 0.45 }
);

document
    .querySelectorAll('main > .sec[data-xp], .hero[data-xp]')
    .forEach((section) => sectionObserver.observe(section));


// ============================================================
// WORLD MAP
// ============================================================

function go(id) {
    document.getElementById(id)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function updateWorldMap() {
    const level = getLevel();

    document.querySelectorAll('.map-node').forEach((node) => {
        const required = Number(node.dataset.minLevel || 1);
        const unlocked = level >= required;
        const badge = node.querySelector('.map-level');

        node.classList.toggle('locked', !unlocked);
        node.setAttribute('aria-disabled', unlocked ? 'false' : 'true');

        if (badge) {
            badge.textContent = unlocked
                ? t('common.unlocked', 'Unlocked')
                : interpolate(t('common.level', 'Lv {{level}}'), { level: required });
        }

        node.classList.toggle(
            'got',
            Boolean(save.visitedMap[node.dataset.node])
        );
    });
}

function visitMapNode(node) {
    const required = Number(node.dataset.minLevel || 1);

    if (getLevel() < required) {
        const message = interpolate(t('toast.reachMap', 'Reach Lv {{level}} to enter this area.'), { level: required });
        talk(message);
        toast(message);
        return;
    }

    const key = node.dataset.node;

    if (!save.visitedMap[key]) {
        save.visitedMap[key] = true;
        awardXP(40, 'reason.map');
    }

    const target = node.dataset.target;
    if (target) go(target);
}

document.querySelectorAll('.map-node').forEach((node) => {
    node.addEventListener('click', () => visitMapNode(node));
});


// ============================================================
// TROPHIES
// ============================================================

const trophyObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const trophy = entry.target;
            const key = trophy.dataset.trophy;

            if (!key || save.trophies[key]) return;

            save.trophies[key] = true;
            saveGame();
            trophy.classList.add('got');

            const title = trophy.querySelector('h3')?.textContent || 'Trophy';

            setTimeout(() => {
                awardXP(120, 'reason.trophy');
                toast(`🏆 ${title}`);
                hop();
            }, Number(trophy.dataset.delay || 0));
        });
    },
    { threshold: 0.65 }
);

document.querySelectorAll('.tro:not(.lock)').forEach((trophy, index) => {
    const key = trophy.dataset.trophy;

    if (save.trophies[key]) {
        trophy.classList.add('got');
    } else {
        trophy.dataset.delay = (index % 3) * 350;
        trophyObserver.observe(trophy);
    }
});


// ============================================================
// RETURN TO WORLD MAP
// ============================================================

function returnToWorldMap() {
    const map = document.getElementById('world');
    if (!map) return;

    map.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

document.querySelectorAll('[data-return-map]').forEach((button) => {
    button.addEventListener('click', returnToWorldMap);
});


// ============================================================
// COMMAND PALETTE
// ============================================================

const randomQuest = () => {
    const unlocked = G
        .map((project, index) => ({ project, index }))
        .filter(({ project }) => projectUnlocked(project));

    if (!unlocked.length) return;

    const pick = unlocked[Math.floor(Math.random() * unlocked.length)];
    go('quests');

    setTimeout(() => openGame(pick.index), 350);
};

const COMMANDS = [
    ['commands.home', () => go('home')],
    ['commands.world', () => go('world')],
    ['commands.saves', () => go('saves')],
    ['commands.quests', () => go('quests')],
    ['commands.skills', () => go('skills')],
    ['commands.jobs', () => go('jobs')],
    ['commands.trophies', () => go('trophies')],
    ['commands.contact', () => go('contact')],
    ['commands.lamp', lamp],
    ['commands.random', randomQuest],
    ['commands.reset', resetGame]
];

let selectedCommand = 0;
let commandList = COMMANDS;

function drawCommands() {
    $('#cmds').innerHTML = commandList
        .map((command, index) => `
            <li>
                <button
                    data-i="${index}"
                    class="${index === selectedCommand ? 'sel' : ''}"
                >
                    ${t(command[0], command[0])}
                </button>
            </li>
        `)
        .join('');
}

function openPalette() {
    $('#q').value = '';
    commandList = COMMANDS;
    selectedCommand = 0;
    drawCommands();
    $('#pal').showModal();
    $('#q').focus();
}

function runCommand(command) {
    if (!command) return;
    $('#pal').close();
    command[1]();
}

$('#q').addEventListener('input', (event) => {
    const value = event.target.value.toLowerCase();

    commandList = COMMANDS.filter((command) =>
        t(command[0], command[0]).toLowerCase().includes(value)
    );

    selectedCommand = 0;
    drawCommands();
});

$('#q').addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
        if (commandList.length) {
            selectedCommand = Math.min(
                selectedCommand + 1,
                commandList.length - 1
            );
            drawCommands();
        }
        event.preventDefault();
    }
    else if (event.key === 'ArrowUp') {
        if (commandList.length) {
            selectedCommand = Math.max(selectedCommand - 1, 0);
            drawCommands();
        }
        event.preventDefault();
    }
    else if (event.key === 'Enter' && commandList[selectedCommand]) {
        runCommand(commandList[selectedCommand]);
    }
});

$('#cmds').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button) runCommand(commandList[Number(button.dataset.i)]);
});

$('#jump').addEventListener('click', openPalette);

window.addEventListener('keydown', (event) => {
    if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k'
    ) {
        event.preventDefault();
        openPalette();
    }
});


// ============================================================
// DIALOGS
// ============================================================

document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
    });
});


// ============================================================
// CLICKING HEARTS
// ============================================================

window.addEventListener('click', (event) => {
    if (event.target.closest('dialog')) return;
    if (event.target.closest('.pcat')) return;

    const heart = document.createElement('span');

    heart.className = 'heart';
    heart.textContent = '♥';
    heart.style.left = `${event.clientX - 8}px`;
    heart.style.top = `${event.clientY - 8}px`;

    document.body.append(heart);

    setTimeout(() => heart.remove(), 1000);
});


// ============================================================
// ORIGINAL SIMPLE PIXEL CAT
// ============================================================

const CAT_IDLE = [
    '.oo........oo...',
    '.obo......obo...',
    '.obbbbbbbbbbo...',
    '.obbbbbbbbbbo...',
    '.obbobbbbobbo...',
    '.obbobbbbobbo...',
    '.obpbbppbbpbo...',
    '..obbbbbbbbo...o',
    '..obbbbbbbbo..ob',
    '.obbbbbbbbbbo.ob',
    '.obbbbbbbbbbo.ob',
    '.obbbbbbbbbboooo',
    '.obbo....obbo...',
    '.oooo....oooo...'
];

const CAT_BLINK = CAT_IDLE.map((row, index) =>
    index === 4 ? '.obbbbbbbbbbo...' : row
);

const CAT_HAPPY = CAT_IDLE.map((row, index) =>
    index === 5 ? '.obobobbobobo...' : row
);

const spr = $('#sprite');
const cat = $('#pcat');
const say = $('#say');

function paint(frame = 'idle') {
    const rows = frame === 'blink'
        ? CAT_BLINK
        : frame === 'happy'
            ? CAT_HAPPY
            : CAT_IDLE;

    const svg = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'svg'
    );

    svg.setAttribute('viewBox', '0 0 16 14');
    svg.setAttribute('shape-rendering', 'crispEdges');
    svg.setAttribute('aria-hidden', 'true');

    rows.forEach((row, y) => {
        [...row].forEach((pixel, x) => {
            if (pixel === '.') return;

            const rect = document.createElementNS(
                'http://www.w3.org/2000/svg',
                'rect'
            );

            const classes = {
                o: 'co',
                b: 'cb',
                p: 'cp'
            };

            rect.setAttribute('class', classes[pixel] || 'cb');
            rect.setAttribute('x', x);
            rect.setAttribute('y', y);
            rect.setAttribute('width', '1');
            rect.setAttribute('height', '1');

            svg.appendChild(rect);
        });
    });

    spr.replaceChildren(svg);
}


// ============================================================
// CAT SPEECH / JUMP
// ============================================================

let catBusy = false;
let speechTimer;

function talk(message) {
    say.textContent = message;
    say.classList.add('on');

    clearTimeout(speechTimer);

    speechTimer = setTimeout(() => {
        say.classList.remove('on');
    }, 1900);
}

function hop() {
    if (catBusy) return;

    catBusy = true;
    paint('happy');

    cat.classList.remove('hop');
    void cat.offsetWidth;
    cat.classList.add('hop');

    setTimeout(() => {
        cat.classList.remove('hop');
        paint('idle');
        catBusy = false;
    }, 900);
}

function levelUp(level) {
    talk(level === MAX_LEVEL ? t('cat.maxLevel', 'MAX LEVEL!') : interpolate(t('cat.levelUp', 'Level {{level}}!'), { level }));
    hop();
}

cat.addEventListener('click', () => {
    talk('Mrrp!');
    hop();
});

setInterval(() => {
    if (catBusy) return;

    paint('blink');

    setTimeout(() => {
        if (!catBusy) paint('idle');
    }, 160);
}, 4200);


// ============================================================
// RESET + INITIALISE
// ============================================================

$('#resetSave').addEventListener('click', resetGame);

updateHUD();
updateWorldMap();
updateLockedProjects();
paint('idle');
applyLanguage(currentLanguage);
