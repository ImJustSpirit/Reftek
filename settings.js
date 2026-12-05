// HELLO! This is the file you are supposed to edit to play with the refsheet.

// If you don't want the headers to appear, just leave each one as "". The fourth header controls the toggle switch's title
const headers = [
	"Works",
	"Outfits",
	"Information",
	"Version"
]

// Set this ig you want an image to appear if one can't be found.
const noImageImage = "https://copyparty.JustSpirit.dev/Public/Reftek/NotFound.webp";

const barLength = 25;        // Sets how many squares long any percentage bars are.
const showPercentage = true; // If percentage is shown
const percentageLeft = "〔";  // Decoration left of percentage
const percentageRight = "〕"; // Decoration right of percentage

// Character Layout
//     title:         REQUIRED
//     angles:        REQUIRED
//     angleToggles:  Needs more than one value to appear. To add the corresponding variants, upload images with "_[name of the toggle]" appended to their filename.
//     outfits:
//     info:
//     colors:

// NOTE on angle toggles:
// While you can have spaces in your angle toggles, please make sure the files don't.
// e.g. "Final Sketch" > _FinalSketch

// For title,                  title: ["t", "{titleText}"]
// For no title,               title: ["n"]
// For image titles,           title: ["i", "{imageURL}"]

// For angles/outfits,         ["{imageTitle}", "{imageURL}"]
// For angles with toggles,    ["{imageTitle}", "{imageURL}", [{angleToggles}]]
// NOTE: If you want to set unique toggles per angle then >> angleToggle: ["Individual"]

// For profiles,               ["p", "{profileTitle}", [{normalInfoBlocks}]]
// For image profile covers,   ["i", "{imageURL}", [{normalInfoBlocks}]]
// For headings,               ["{headingText}", "h"]
// For unordered list,         ["{headingText}", "l" [{listValues}]]
// For notes,                  ["{noteText}", "n"]
// For centered notes,         ["{noteText}", "c"]
// For percentage bars,        [{percentageNumber}, "b"],
// For named percentage bars,  ["{headingText}", {percentage}, "s"],

// For colors,                 ["{hexCode}", "{text}"]
// For colors by outfit,       ["{hexCode}", "{text}", "{outfitTitle}"]
// For colors by outfit array, ["{hexCode}", "{text}", [{outfitTitles}]]

const characters = [
// Spirit
	{
		title: ["t", "Spirit"],
		angles: [
			["Forest Walking (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfForestChar.webp"],
			["Relaxing in the Tavern (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfTavernChar.webp"]
		],
		angleToggles: [
			"Character",
			"Full",
			"Final",
			"Sketch",
		],
		outfits: [],
		info: [
			["Character Details", "h"],
			["Name", "Spirit"],
			["Age", "20"],
			["Birthday", "02/02"],
			["Species", "Human"],
			["Height", "184cm"],
			["Gender", "Male (he/him)"],

			["Artists", "h"],
			["BlueSunfish", "https://bluesunfish.carrd.co"],

			["Links", "h"],
			["Pinterest Board", "https://pin.it/iTCcUO1oE"],
			["Playlist", "https://open.spotify.com/playlist/4cgUQeUmxqwmY4ttJ59GqF"],

			["Appears in", "h"],
			["YouTube", "https://youtube.com/@ImJustSpirit"],
			["Twitch", "https://twitch.tv/ImJustSpirit"],

			["About", "h"],
			["Spirit is the closest thing I have to a representing myself character wise. A self-insert maybe. Not inserted into any particular world or event, he has no backstory or narrative, but he is not me. He is his own individual, just one I share many characteristics with.", "n"],
		
			["Extras", "h"],
			["Sexuality", "Straight"],
			["Relationship", "Single"],
			["Importance", "Main Character"],
			["I am Selfless > I am Selfish", "c"],
			[74, "b"],
			["I am always Wrong > I am always Right", "c"],
			[82, "b"],
			["I Conform > I Rebel", "c"],
			[44, "b"],
			["My potential is Little > My potential is Great", "c"],
			[70, "b"],
			["My potential is Unfulfilled > My potential is Fulfilled", "c"],
			[35, "b"]
		],
		colors: [
		],
	},
// Zeuzera
	{
		title: ["t", "Zeuzera"],
		angles: [
			["Zeuzera Falling (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfZeuzeraFall.webp", ["Full", "Sketch"]],
			["Zeuzera Tree (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfZeuzeraTree.webp", ["Full", "Sketch"]],
			["Zeuzera Headshot (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfZeuzeraHeadshot.webp"]
		],
		angleToggles: ["Individual"],
		outfits: [
			["Part 1 - Full Outfit (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfZeuzeraConceptP1FullOutfit.webp"],
			["Part 1 - No Scarf (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfZeuzeraConceptP1NoScarf.webp"],
			["Part 1 - No Cloak (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfZeuzeraConceptP1NoCloak.webp"],
			["Part 2 - Full Outfit (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfZeuzeraConceptP2FullOutfit.webp"],
			["Part 2 - No Scarf (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfZeuzeraConceptP2NoScarf.webp"],
			["Cloak Design (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfZeuzeraCloakDesign.webp"],
			["Wing Design (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfZeuzeraWingDesign.webp"]
		],
		info: [
			["p", "Act 1", [
				["Character Details", "h"],
				["Name", "Zeuzera"],
				["Age", "20"],
				["Birthday", "??/??"],
				["Species", "Mottlefolk"],
				["Height", "50cm"],
				["Gender", "Male (he/him)"],

				["Artists", "h"],
				["BlueSunfish", "https://bluesunfish.carrd.co"],

				["Links", "h"],
				["Pinterest Board", "https://pin.it/nv0Y5Np1X"],
				["Playlist", "https://open.spotify.com/playlist/2C73i71ZL5NiNXsBFohWCO"],

				["Appears in", "h"],
				["Fragments SMP", "https://www.youtube.com/playlist?list=PLvvSNqZrm3ls8RWb0IAV-mwRMQxFCy__K"],

				["About", "h"],
				["Zeuzera is a young mottlefolk who has always had a fascination with magic, to the point he followed it through his entire academic life. Years of work eventually earned him an apprenticeship at a well-known atelier, one where he was made to handle endless paperwork and never allowed to learn any magic of his own. Years in, while flying home after hours of overwork, he finds himself plummeting out of the sky into an unfamiliar world.", "n"],
				
				["Extras", "h"],
				["Sexuality", "??"],
				["Relationship", "Single"],
				["Importance", "Main Character"],
				["I am Selfless > I am Selfish", "c"],
				[38, "b"],
				["I am always Wrong > I am always Right", "c"],
				[64, "b"],
				["I Conform > I Rebel", "c"],
				[10, "b"],
				["My potential is Little > My potential is Great", "c"],
				[53, "b"],
				["My potential is Unfulfilled > My potential is Fulfilled", "c"],
				[43, "b"]
			]],
			["p", "Act 2", [
				["Character Details", "h"],
				["Name", "Zeuzera"],
				["Age", "21"],
				["Birthday", "??/??"],
				["Species", "Mottlefolk"],
				["Height", "50cm"],
				["Gender", "Male (he/him)"],

				["Artists", "h"],
				["BlueSunfish", "https://bluesunfish.carrd.co"],

				["Links", "h"],
				["Pinterest Board", "https://pin.it/nv0Y5Np1X"],
				["Playlist", "https://open.spotify.com/playlist/2C73i71ZL5NiNXsBFohWCO"],

				["Appears in", "h"],
				["Fragments SMP", "https://www.youtube.com/playlist?list=PLvvSNqZrm3ls8RWb0IAV-mwRMQxFCy__K"],

				["About", "h"],
				["I NEED TO WRITE THE ABOUT RAHHHHH", "n"],
				
				["Extras", "h"],
				["Sexuality", "??"],
				["Relationship", "Single"],
				["Importance", "Main Character"],
				["I am Selfless > I am Selfish", "c"],
				[68, "b"],
				["I am always Wrong > I am always Right", "c"],
				[75, "b"],
				["I Conform > I Rebel", "c"],
				[30, "b"],
				["My potential is Little > My potential is Great", "c"],
				[78, "b"],
				["My potential is Unfulfilled > My potential is Fulfilled", "c"],
				[58, "b"]
			]]
		],
		colors: [
			["", "<===== Body =====>", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)",
				"Part 2 - Full Outfit (BlueSunfish)",
				"Part 2 - No Scarf (BlueSunfish)"
			]],
			["FFF1E9", "Skin", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)",
				"Part 2 - Full Outfit (BlueSunfish)",
				"Part 2 - No Scarf (BlueSunfish)"
			]],
			["8CBCFF", "Eyes", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)",
				"Part 2 - Full Outfit (BlueSunfish)",
				"Part 2 - No Scarf (BlueSunfish)"
			]],
			["5B4544", "Hair", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)",
				"Part 2 - Full Outfit (BlueSunfish)",
				"Part 2 - No Scarf (BlueSunfish)"
			]],
			["D2CACA", "Hair Whites", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)",
				"Part 2 - Full Outfit (BlueSunfish)",
				"Part 2 - No Scarf (BlueSunfish)"
			]],
			["", "<===== Clothes =====>", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)",
				"Part 2 - Full Outfit (BlueSunfish)",
				"Part 2 - No Scarf (BlueSunfish)"
			]],
// Part 1 Outfit
			["FFFFFF", "Shirt", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)"
			]],
			["4A3A3A", "Shorts", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)"
			]],
			["262939", "Leggings", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)"
			]],
// Part 2 Outfit
			["5C5C5C", "Shirt", [
				"Part 2 - Full Outfit (BlueSunfish)",
				"Part 2 - No Scarf (BlueSunfish)"
			]],
			["383642", "Trousers", [
				"Part 2 - Full Outfit (BlueSunfish)",
				"Part 2 - No Scarf (BlueSunfish)"
			]],
			["CD9D55", "Buttons", [
				"Part 2 - Full Outfit (BlueSunfish)",
				"Part 2 - No Scarf (BlueSunfish)"
			]],
// No Specific Part
			["555F7A", "Scarf", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 2 - Full Outfit (BlueSunfish)"
			]],
			["4A3A3A", "Boots", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)",
				"Part 2 - Full Outfit (BlueSunfish)",
				"Part 2 - No Scarf (BlueSunfish)"
			]],
			["D2CACA", "Boot Fur", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)",
				"Part 2 - Full Outfit (BlueSunfish)",
				"Part 2 - No Scarf (BlueSunfish)"
			]],
			["", "<===== Cloak/Wings =====>", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)",
				"Cloak Design (BlueSunfish)",
				"Wing Design (BlueSunfish)"
			]],
			["9D8177", "Brown", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)",
				"Cloak Design (BlueSunfish)",
				"Wing Design (BlueSunfish)"
			]],
			["5B4544", "Dark Brown", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)",
				"Cloak Design (BlueSunfish)",
				"Wing Design (BlueSunfish)"
			]],
			["463337", "Accent", "Wing Design (BlueSunfish)"],
			["D2CACA", "Light", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)",
				"Cloak Design (BlueSunfish)",
				"Wing Design (BlueSunfish)"
			]],
			["555F7A", "Blue", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)",
				"Cloak Design (BlueSunfish)",
				"Wing Design (BlueSunfish)"
			]],
			["383232", "Black", [
				"Part 1 - Full Outfit (BlueSunfish)",
				"Part 1 - No Scarf (BlueSunfish)",
				"Part 1 - No Cloak (BlueSunfish)",
				"Cloak Design (BlueSunfish)",
				"Wing Design (BlueSunfish)"
			]]
		],
	},
// Lyra
	{
		title: ["t", "Lyra"],
		angles: [
			["Before the Story (KazuoNT)", "https://copyparty.JustSpirit.dev/Public/Reftek/kzLyra.webp", ["Character", "Background"]],
			["Christmas Date (Chen)", "https://copyparty.JustSpirit.dev/Public/Reftek/chLyraDate.png", ["Full", "No Background"]]
		],
		angleToggles: ["Individual"],
		outfits: [],
		info: [
			["Character Details", "h"],
			["Name", "Lyra Arnwood"],
			["Age", "16"],
			["Birthday", "29/08"],
			["Species", "Human"],
			["Height", "165cm"],
			["Gender", "Female (she/her)"],

			["Artists", "h"],
			["KazuoNT", "https://vgen.co/KazuoNT"],
			["Chen", "https://vgen.co/Chen_5"],

			["Links", "h"],
			["VSona", "https://vsona.co/lyra-arnwood"],
			["Playlist", "https://open.spotify.com/playlist/2mnCw9vonVQEFctKxTomE4"],

			["Appears in", "h"],
			["Another Starling", "https://archiveofourown.org/works/70562936"],

			["About", "h"],
			["I NEED TO WRITE THE ABOUT RAHHHHH", "n"],

			["Extras", "h"],
			["Sexuality", "Straight"],
			["Relationship", "Single"],
			["Importance", "Main Character"],
			["I am Selfless > I am Selfish", "c"],
			[92, "b"],
			["I am always Wrong > I am always Right", "c"],
			[86, "b"],
			["I Conform > I Rebel", "c"],
			[83, "b"],
			["My potential is Little > My potential is Great", "c"],
			[90, "b"],
			["My potential is Unfulfilled > My potential is Fulfilled", "c"],
			[24, "b"]
		],
		colors: [
			["ADEBB3", "Eyes"],
			["954535", "Hair"],
			["DCA864", "Hair Tips"],
		],
	},
// Haris
	{
		title: ["t", "Haris"],
		angles: [
			["Haris (NoahEvergreen)", "https://copyparty.JustSpirit.dev/Public/Reftek/egHaris.webp"]
		],
		angleToggles: [],
		outfits: [],
		info: [
			["Character Details", "h"],
			["Name", "Haris"],
			["Age", "28"],
			["Birthday", "??/??"],
			["Species", "Half-Zombie"],
			["Height", "174cm"],
			["Gender", "Male (he/him)"],

			["Artists", "h"],
			["NoahEvergreen", "https://www.youtube.com/@noahevergreen"],

			["Links", "h"],
			["Playlist", "https://open.spotify.com/playlist/35Lr1HCcI2w0sTCEk6deaC"],

			["About", "h"],
			["Human male fighter but you give him a ton of feats and then kill him so he can be resurrected as a half-undead. Yeah, that's Haris. He's a fighter who hails from a wandering tribe located on the windswept plains of Farym. He has spent the last few years wandering the land, in search of a final name (last name basically). In the tribe, final names are awarded as a sign of completing a great feat so few have them and they're not passed through families. Haris has been travelling and offering his services as a bodyguard for those travelling the open road. While he has completed many quests, becoming quite seasoned for his age, he has yet to complete anything he deems worthy to return to his tribe about.", "n"],

			["Extras", "h"],
			["Sexuality", "Straight"],
			["Relationship", "??"],
			["Importance", "Main Character"],
			["I am Selfless > I am Selfish", "c"],
			[23, "b"],
			["I am always Wrong > I am always Right", "c"],
			[65, "b"],
			["I Conform > I Rebel", "c"],
			[73, "b"],
			["My potential is Little > My potential is Great", "c"],
			[84, "b"],
			["My potential is Unfulfilled > My potential is Fulfilled", "c"],
			[52, "b"]
		],
		colors: [
		],
	},
// Shpeele
	{
		title: ["t", "Shpeele"],
		angles: [
			["Shpeele Munch (AthyDrawz)", "https://copyparty.JustSpirit.dev/Public/Reftek/atShpeele.webp"],
			["Shpeele Pose (Noqueno)", "https://copyparty.JustSpirit.dev/Public/Reftek/nqShpeele.webp", ["Character", "Background"]]
		],
		angleToggles: ["Individual"],
		outfits: [],
		info: [
			["Character Details", "h"],
			["Name", "Shpeele Bluedot"],
			["Age", "16"],
			["Birthday", "??/??"],
			["Species", "Hitsujimimi"],
			["Height", "148cm"],
			["Gender", "Female (she/her)"],

			["Artists", "h"],
			["AthyDrawz", "https://x.com/AthyDrawz"],
			["Noqueno", "https://x.com/siquesis"],

			["Links", "h"],
			["Playlist", "https://open.spotify.com/playlist/6BUwgsd4rOJMUDlsivw32k"],

			["About", "h"],
			["I made Shpeele for a D&D campaign a long time ago which never ended up going anywhere and she's yet to be re-homed. She's a ranger warlock multiclass and he patron is the 'Wolf in Sheep's Clothing' an imprisoned patron who decided their best bet at freedom was turning a sheep into a human and giving them a matching lifespan.", "n"],
		
			["Extras", "h"],
			["Sexuality", "Aroace"],
			["Relationship", "Single"],
			["Importance", "Main Character"],
			["I am Selfless > I am Selfish", "c"],
			[94, "b"],
			["I am always Wrong > I am always Right", "c"],
			[39, "b"],
			["I Conform > I Rebel", "c"],
			[68, "b"],
			["My potential is Little > My potential is Great", "c"],
			[41, "b"],
			["My potential is Unfulfilled > My potential is Fulfilled", "c"],
			[76, "b"]
		],
		colors: [
			["", "<===== Body =====>"],
			["FEE7EB", "Skin"],
			["9ADDEE", "Eyes"],
			["F6F1E8", "Hair"],
			["B69C6B", "Hair Tips"],
			["906952", "Horns"],
			["906952", "Hooves"],
			["", "<===== Clothes =====>"],
			["CCF3BA", "Shirt"],
			["F5B95E", "Shirt Collar"],
			["48270F", "Jacket"],
			["F4F8FD", "Jacket Fur"],
			["3535F2", "Marking"],
			["D8B97D", "Shorts"],
		],
	},
// Selen
	{
		title: ["t", "Selen Gatsby"],
		angles: [
			["Selen Headshot (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfSelenHeadshot.webp"]
		],
		angleToggles: [],
		outfits: [],
		info: [
			["Character Details", "h"],
			["Name", "Selen"],
			["Age", "28"],
			["Birthday", "??/??"],
			["Species", "Human"],
			["Height", "188cm"],
			["Gender", "Female (she/her)"],

			["Artists", "h"],
			["BlueSunfish", "https://bluesunfish.carrd.co"],

			["Links", "h"],
			["Playlist", "???"],

			["About", "h"],
			["I NEED TO WRITE THE ABOUT RAHHHHH", "n"],

			["Extras", "h"],
			["Sexuality", "Pansexual"],
			["Relationship", "Poly"],
			["Importance", "Main Character"],
			["I am Selfless > I am Selfish", "c"],
			[37, "b"],
			["I am always Wrong > I am always Right", "c"],
			[74, "b"],
			["I Conform > I Rebel", "c"],
			[32, "b"],
			["My potential is Little > My potential is Great", "c"],
			[64, "b"],
			["My potential is Unfulfilled > My potential is Fulfilled", "c"],
			[85, "b"]
		],
		colors: [],
	},
// Grace
	{
		title: ["t", "Grace"],
		angles: [
			["Grace Fullbody (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfGraceFullbody.webp", ["Final", "Sketch", "Final Design", "Design Test"]]
		],
		angleToggles: ["Individual"],
		outfits: [],
		info: [
			["Character Details", "h"],
			["Name", "Grace"],
			["Age", "25"],
			["Birthday", "??/??"],
			["Species", "Human"],
			["Height", "162cm"],
			["Gender", "Female (she/her)"],

			["Artists", "h"],
			["BlueSunfish", "https://bluesunfish.carrd.co"],

			["Links", "h"],
			["Playlist", "???"],

			["Appears in", "h"],
			["Fell into a Heap", "https://archiveofourown.org/works/76907281"],
			["Grandeur", "https://www.youtube.com/playlist?list=PLOnViPJIERso"],

			["About", "h"],
			["I NEED TO WRITE THE ABOUT RAHHHHH", "n"],

			["Extras", "h"],
			["Sexuality", "??"],
			["Relationship", "??"],
			["Importance", "Side Character"],
			["I am Selfless > I am Selfish", "c"],
			[14, "b"],
			["I am always Wrong > I am always Right", "c"],
			[46, "b"],
			["I Conform > I Rebel", "c"],
			[31, "b"],
			["My potential is Little > My potential is Great", "c"],
			[39, "b"],
			["My potential is Unfulfilled > My potential is Fulfilled", "c"],
			[50, "b"]
		],
		colors: [],
	},
// Vic
	{
		title: ["t", "Vic"],
		angles: [
			["Vic Fullbody (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfVicFullbody.webp", ["Final", "Sketch", "Final Design", "Design Test"]]
		],
		angleToggles: ["Individual"],
		outfits: [],
		info: [
			["Character Details", "h"],
			["Name", "Vic"],
			["Age", "22"],
			["Birthday", "??/??"],
			["Species", "Human"],
			["Height", "191cm"],
			["Gender", "Female (she/her)"],

			["Artists", "h"],
			["BlueSunfish", "https://bluesunfish.carrd.co"],

			["Links", "h"],
			["Playlist", "???"],

			["Appears in", "h"],
			["Fell into a Heap", "https://archiveofourown.org/works/76907281"],
			["Grandeur", "https://www.youtube.com/playlist?list=PLOnViPJIERso"],

			["About", "h"],
			["I NEED TO WRITE THE ABOUT RAHHHHH", "n"],

			["Extras", "h"],
			["Sexuality", "??"],
			["Relationship", "??"],
			["Importance", "Side Character"],
			["I am Selfless > I am Selfish", "c"],
			[26, "b"],
			["I am always Wrong > I am always Right", "c"],
			[82, "b"],
			["I Conform > I Rebel", "c"],
			[12, "b"],
			["My potential is Little > My potential is Great", "c"],
			[67, "b"],
			["My potential is Unfulfilled > My potential is Fulfilled", "c"],
			[83, "b"]
		],
		colors: [],
	},
]

// ANIMATIONS
// This will be replaced with preset animations later but for now you can just modify this code.
const keyframesLeft = [
	{transform: 'translateX(10px)'},
	{transform: 'translateX(0px)'}
];
const keyframesRight = [
	{transform: 'translateX(-10px)'},
	{transform: 'translateX(0px)'}
];
const options = {
	duration: 400,
	easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
	fill: 'forwards'
};

// ADVANCED
const preloadAssets = false