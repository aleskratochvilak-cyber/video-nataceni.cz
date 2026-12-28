export const languages = {
	cs: 'Čeština',
	en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const langPaths: Lang[] = Object.keys(languages) as Lang[];

/** Prefix a root-relative path with the site base (e.g. /video-nataceni.cz) */
export const withBase = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;

/** Page paths per language (the contact slug differs: kontakt / contact) */
export const paths = {
	home: { cs: withBase('/cs/'), en: withBase('/en/') },
	contact: { cs: withBase('/cs/kontakt/'), en: withBase('/en/contact/') },
	events: { cs: withBase('/cs/kameraman-na-akce-a-konference/'), en: withBase('/en/events-and-conferences/') },
	municipalities: { cs: withBase('/cs/videa-pro-mesta-a-obce/'), en: withBase('/en/videos-for-towns-and-municipalities/') },
	weddings: { cs: withBase('/cs/svatebni-videa/'), en: withBase('/en/wedding-videos/') },
	videoPodcasts: { cs: withBase('/cs/videopodcasty/'), en: withBase('/en/video-podcasts/') },
	aftermovies: { cs: withBase('/cs/aftermovie-reportaze-z-akci/'), en: withBase('/en/aftermovies-and-event-films/') },
	gdpr: { cs: withBase('/cs/gdpr/'), en: withBase('/en/gdpr/') },
	faq: { cs: withBase('/cs/faq/'), en: withBase('/en/faq/') },
	blog: { cs: withBase('/cs/blog/'), en: withBase('/en/blog/') },
} as const satisfies Record<string, Record<Lang, string>>;

/** Address of one blog article (the slug is the same in both languages) */
export const postPath = (lang: Lang, slug: string) => withBase(`/${lang}/blog/${slug}/`);

export const contact = {
	phone: '+420 608 121 114',
	phoneHref: 'tel:+420608121114',
	email: 'info@video-nataceni.cz',
	emailHref: 'mailto:info@video-nataceni.cz',
};

interface Service {
	title: string;
	text: string;
	tags: string[];
	link?: { label: string; href: string };
}

interface Content {
	meta: { title: string; description: string };
	nav: { services: string; work: string; about: string; blog: string; faq: string; contact: string; menu: string; close: string };
	hero: { kicker: string; line1: string; line2: string; sub: string; cta: string };
	services: { heading: string; items: Service[] };
	clients: { label: string };
	work: { heading: string; play: string; video: string; close: string };
	about: { heading: string; lead: string; paragraphs: string[]; trainingTitle: string; training: string };
	contact: { heading: string; lead: string; phone: string; email: string; area: string; areaValue: string };
	contactPage: {
		metaTitle: string; metaDescription: string; eyebrow: string; heading: string; lead: string;
		name: string; namePh: string; email: string; emailPh: string; phone: string; phoneOptional: string; phonePh: string;
		message: string; messagePh: string; consentPre: string; consentLink: string; consentPost: string;
		send: string; sending: string; successTitle: string; successText: string; back: string; error: string; fallback: string;
	};
	footer: { rights: string };
}

export const content: Record<Lang, Content> = {
	cs: {
		meta: {
			title: 'Kameraman Praha | Aftermovie, firemní a eventová videa',
			description:
				'Kameraman a videomaker pro aftermovie, reportáže z akcí, konference a firemní videa. Praha, Středočeský kraj i natáčení po celé ČR.',
		},
		nav: { services: 'Služby', work: 'Portfolio', about: 'O nás', blog: 'Blog', faq: 'FAQ', contact: 'Kontakt', menu: 'Menu', close: 'Zavřít' },
		hero: {
			kicker: 'Kameraman · Videomaker · Produkce',
			line1: 'Videa, která',
			line2: 'vyprávějí příběh.',
			sub: 'Profesionální natáčení videí pro firmy, pořadatele akcí i města. Aftermovie, reportáže a firemní videa – Praha, Středočeský kraj i celá ČR.',
			cta: 'Nezávazná poptávka',
		},
		services: {
			heading: '',
			items: [
				{
					title: 'Aftermovie a reportáže z akcí',
					text: 'Dynamická videa z městských slavností, festivalů, kulturních a sportovních akcí. Zachytíme atmosféru, emoce i to nejdůležitější z celé události.',
					link: { label: 'Aftermovie a reportáže z akcí', href: paths.aftermovies.cs },
					tags: ['aftermovie', 'festivaly a slavnosti', 'reportáže z akcí'],
				},
				{
					title: 'Svatební videa',
					text: 'Filmové zachycení svatebního dne od příprav a obřadu po večerní oslavu. Natáčíme také rodinné oslavy, narozeniny a významná výročí.',
					link: { label: 'Svatební videa', href: paths.weddings.cs },
					tags: ['svatební kameraman', 'svatební film', 'rodinné oslavy'],
				},
				{
					title: 'Konference a firemní akce',
					text: 'Profesionální videozáznamy a reportáže z konferencí, firemních setkání a společenských akcí. Připravíme také krátké výstupy pro sociální sítě.',
					link: { label: 'Natáčení akcí a konferencí', href: paths.events.cs }, 
					tags: ['konference', 'firemní eventy', 'krátká videa a Reels'],
				},
				{
					title: 'Firemní a propagační videa',
					text: 'Propagační videa pro firmy, města a městské části. Představíme služby, projekty, zajímavá místa i život v obci – od námětu přes natáčení až po finální střih.',
					link: { label: 'Videa pro města a obce', href: paths.municipalities.cs },
					tags: ['firemní prezentace', 'propagační videa měst a obcí', 'promo spoty'],
				},
				{
					title: 'Videopodcasty a rozhovory',
					text: 'Natáčení videopodcastů, rozhovorů a odborného videoobsahu. Zkušenosti zahrnují také zdravotnická témata a rozhovory s odborníky.',
					link: { label: 'Natáčení videopodcastů', href: paths.videoPodcasts.cs }, 
					tags: ['videopodcasty', 'rozhovory', 'odborná videa'],
				},
				{
					title: 'Reels a krátká videa pro sociální sítě',
					text: 'Kromě výsledného aftermovie připravíme také krátká videa pro Instagram Reels, Facebook nebo YouTube Shorts. Přímo na místě zachytíme aktuální dění, sestříháme dynamické výstupy a můžeme je publikovat už během akce.',
					tags: ['Instagram Reels', 'YouTube Shorts', 'publikování během akce'],
				},
			
			],
		},
		clients: { label: 'Klienti' },
		work: {
			heading: 'Portfolio',
			play: 'Přehrát',
			video: 'Ukázka',
			close: 'Zavřít video',
		},
		about: {
			heading: 'O nás',
			lead: 'Zkušenosti z televizního a filmového prostředí a dlouholetá praxe v natáčení různých typů videí.',
			paragraphs: [
				'Zajišťujeme kompletní výrobu videí pro firmy, pořadatele akcí i jednotlivce – od natáčení přes střih až po finální zpracování. Podle projektu zapojujeme také další kameramany, zvukaře a postprodukční specialisty.',
				'Věnujeme se aftermovie a reportážím z akcí, konferencím, firemním a propagačním videím, rozhovorům i dalším formátům. Spolupracujeme také s televizními společnostmi a produkčními domy.',
			],
			trainingTitle: 'Mediální trénink',
			training:
				'Připravíme vás nebo váš tým na vystupování před kamerou. Naučíme vás přirozený projev, zvládání trémy, práci s řečí těla i hlasem. Ideální pro firemní mluvčí, manažery, moderátory i lektory.',
		},
		contact: {
			heading: 'Napište nám',
			lead: 'Víte přesně, co chcete, nebo jen tušíte? Rádi záměr probereme a vymyslíme nejlepší řešení právě pro vás.',
			phone: 'Telefon',
			email: 'E-mail',
			area: 'Působnost',
			areaValue: 'Celá ČR',
		},
		contactPage: {
			metaTitle: 'Nezávazná poptávka – video-natáčení',
			metaDescription:
				'Napište nám, co potřebujete natočit. Ozveme se vám s nezávaznou kalkulací svatebního, firemního nebo eventového videa.',
			eyebrow: 'Nezávazná poptávka',
			heading: 'Napište nám',
			lead: 'Víte přesně, co chcete, nebo jen tušíte? Napište pár vět, rádi záměr probereme a nabídneme nejlepší řešení.',
			name: 'Jméno / Název společnosti',
			namePh: 'Zadejte jméno…',
			email: 'E-mail',
			emailPh: 'Zadejte e-mail…',
			phone: 'Telefon',
			phoneOptional: 'nepovinné',
			phonePh: '+420 …',
			message: 'Zpráva',
			messagePh: 'Co potřebujete natočit? Kdy a kde? Přibližná délka…',
			consentPre: 'Odesláním souhlasíte se',
			consentLink: 'zpracováním osobních údajů',
			consentPost: '.',
			send: 'Odeslat poptávku',
			sending: 'Odesílám…',
			successTitle: 'Vaše zpráva byla odeslána!',
			successText: 'Děkujeme. Ozveme se vám co nejdříve s nezávaznou kalkulací.',
			back: 'Zpět na úvod',
			error: 'Zprávu se nepodařilo odeslat. Zkuste to prosím znovu, nebo nám napište na',
			fallback: 'Otevřel se váš e-mailový program s připravenou zprávou. Stačí ji odeslat.',
		},
		footer: { rights: 'Všechna práva vyhrazena.' },
	},
	en: {
		meta: {
			title: 'Video-natáčení – weddings, corporate events and promo videos',
			description:
				'Wedding films, company spots and event coverage that move people and win clients. Cameraman, videomaker, producer.',
		},
		nav: { services: 'Services', work: 'Work', about: 'About us', blog: 'Blog', faq: 'FAQ', contact: 'Contact', menu: 'Menu', close: 'Close' },
		hero: {
			kicker: 'Cameraman · Videomaker · Production',
			line1: 'Videos that',
			line2: 'tell your story.',
			sub: 'From the first shot to the final cut, we help your brand through the picture.',
			cta: 'Get a free quote',
		},
		services: {
			heading: '',
			items: [
				{
					title: 'Aftermovies and event reports',
					text: 'Dynamic films from city celebrations, festivals, cultural and sports events. We capture the atmosphere, emotion and key moments.',
					tags: ['aftermovies', 'festivals and celebrations', 'event reports'],
				},
				{
					title: 'Conferences and corporate events',
					text: 'Professional video coverage of conferences, corporate gatherings and business events, with short edits available for social media.',
					tags: ['conferences', 'corporate events', 'short social videos'],
				},
				{
					title: 'Corporate and promotional videos',
					text: 'Promotional videos for companies, towns and city districts. We present services, projects, local places and community life, from the initial concept to the final edit.',
					link: { label: 'Videos for towns and municipalities', href: paths.municipalities.en },
					tags: ['company profiles', 'municipal promotional videos', 'promotional spots'],
				},
				{
					title: 'Video podcasts and interviews',
					text: 'Filming video podcasts, interviews and expert-led video content, including projects on healthcare topics.',
					tags: ['video podcasts', 'interviews', 'expert videos'],
				},
				{
					title: 'Reels and short-form social videos',
					text: 'Alongside the final aftermovie, we create short videos for Instagram Reels, Facebook and YouTube Shorts. We capture the action on site, edit dynamic clips and can publish them while the event is still underway.',
					tags: ['Instagram Reels', 'YouTube Shorts', 'live event content'],
				},
			
			],
		},
		clients: { label: 'Clients' },
		work: {
			heading: 'Work',
			play: 'Play',
			video: 'Sample',
			close: 'Close video',
		},
		about: {
			heading: 'About us',
			lead: 'Years of experience in television and film, applied to a wide range of video productions.',
			paragraphs: [
				'We produce videos for companies, event organizers and individuals, from filming and editing to final delivery. Depending on the project, we work with additional camera operators, sound engineers and post-production specialists.',
				'Our work includes aftermovies and event reports, conferences, corporate and promotional videos, interviews and other formats. We also collaborate with television companies and production houses.',
			],
			trainingTitle: 'Media training',
			training:
				'We will prepare you or your team for appearing in front of the camera. We will teach you a natural delivery, how to handle nerves, and how to work with body language and voice. Ideal for company spokespeople, managers, presenters and lecturers.',
		},
		contact: {
			heading: 'Get in touch',
			lead: 'Know exactly what you want, or only have a hunch? We are happy to talk it through and find the best solution for you.',
			phone: 'Phone',
			email: 'E-mail',
			area: 'Coverage',
			areaValue: 'All of Czechia',
		},
		contactPage: {
			metaTitle: 'Free quote request – video-natáčení',
			metaDescription:
				'Tell us what you need filmed. We will get back to you with a free quote for wedding, corporate or event video.',
			eyebrow: 'Free quote',
			heading: 'Get in touch',
			lead: 'Know exactly what you want, or only have a hunch? Write a few lines and we will talk it through and suggest the best solution.',
			name: 'Name / Company',
			namePh: 'Enter your name…',
			email: 'E-mail',
			emailPh: 'Enter your e-mail…',
			phone: 'Phone',
			phoneOptional: 'optional',
			phonePh: '+420 …',
			message: 'Message',
			messagePh: 'What do you need filmed? When and where? Approximate length…',
			consentPre: 'By sending you agree to the',
			consentLink: 'processing of personal data',
			consentPost: '.',
			send: 'Send request',
			sending: 'Sending…',
			successTitle: 'Your message has been sent!',
			successText: 'Thank you. We will get back to you shortly with a free quote.',
			back: 'Back to home',
			error: 'The message could not be sent. Please try again, or write to us at',
			fallback: 'Your e-mail app has opened with a prepared message. Just send it.',
		},
		footer: { rights: 'All rights reserved.' },
	},
};
