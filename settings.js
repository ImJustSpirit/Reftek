// HELLO! This is the file you are supposed to edit to play with the refsheet.

// TITLES
// If you don't want the headers to appear, just leave each one as "". The fourth header controls the toggle switch's title
const headers = [
	"Works",
	"Outfits",
	"Data",
	"Version"
]

// CHARACTERS
// Add as many characters as you want, separated by curly brackets. All characters must have at least the following parameters: title, angles
const characters = [
	// TITLE
	// To use a text title, put "t" as the first value and your desired title as the second.
	// To use an image title, put "i" as the first value and the path to the image as the second.
	// If you don't want to use a title, put the first value as "n".
	// const title = ["i", "https://copyparty.JustSpirit.dev/Public/Reftek/logo.svg"]

	// ANGLES
	// Display name first, file path second.

	// ANGLE TOGGLES
	// If there is only one element here it won't appear. To add the corresponding variants, upload images with "_[name of the toggle]" appended to their filename.

	// OUTFITS
	// Display name first, file path second.

	// INFORMATION
	// Type of info first, description second.
	// For headings, Put the heading text as the first value and then put "h" as the second.
	// For unordered lists, Put the heading text as the first value and then put "l" as the second. Then for a third value, make an array that contains each list item as a separate string.
	// For notes without labels, put your note as the first value and then put "n" as the second.

	// COLORS 
	// HEX code first, use case second, and optionally, the outfit third.
	// For headings, Put the heading text as the first value and then put "h" as the second.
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
			["Race", "Human"],
			["Height", "184cm"],
			["Gender", "Male (he/him)"],

			["Artists", "h"],
			["BlueSunfish", "https://bluesunfish.carrd.co"],

			["Extras", "h"],
			["Pinterest Board", "https://pin.it/iTCcUO1oE"],
			["Playlist", "https://open.spotify.com/playlist/4cgUQeUmxqwmY4ttJ59GqF"],

			["Appears in", "h"],
			["YouTube", "https://youtube.com/@ImJustSpirit"],
			["Twitch", "https://twitch.tv/ImJustSpirit"],

			["About", "h"],
			["I NEED TO WRITE THE ABOUT RAHHHHH", "n"]
		],
		colors: [
		],
	},
// Zeuzera
	{
		title: ["t", "Zeuzera"],
		angles: [
			["Zeuzera Falling (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfZeuzeraFall.webp"],
			["Zeuzera Tree (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfZeuzeraTree.webp"],
			["Zeuzera Headshot (BlueSunfish)", "https://copyparty.JustSpirit.dev/Public/Reftek/bfZeuzeraHeadshot.webp"]
		],
		angleToggles: [
			"Full",
			"Sketch"
		],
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
			["Character Details", "h"],
			["Name", "Zeuzera"],
			["Age", "20"],
			["Birthday", "??/??"],
			["Race", "Mottlefolk"],
			["Height", "50cm"],
			["Gender", "Male (he/him)"],

			["Artists", "h"],
			["BlueSunfish", "https://bluesunfish.carrd.co"],

			["Extras", "h"],
			["Pinterest Board", "https://pin.it/nv0Y5Np1X"],
			["Playlist", "https://open.spotify.com/playlist/2C73i71ZL5NiNXsBFohWCO"],

			["Appears in", "h"],
			["Fragments SMP", "https://www.youtube.com/playlist?list=PLvvSNqZrm3ls8RWb0IAV-mwRMQxFCy__K"],

			["About", "h"],
			["I NEED TO WRITE THE ABOUT RAHHHHH", "n"]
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
			["Before the Story (KazuoNT)", "https://copyparty.JustSpirit.dev/Public/Reftek/kzLyra.webp"]
		],
		angleToggles: [
			"Full",
			"Background"
		],
		outfits: [],
		info: [
			["Character Details", "h"],
			["Name", "Lyra Arnwood"],
			["Age", "16"],
			["Birthday", "29/08"],
			["Height", "165cm"],
			["Gender", "Female (she/her)"],

			["Artists", "h"],
			["KazuoNT", "https://vgen.co/KazuoNT"],

			["Extras", "h"],
			["VSona", "https://vsona.co/lyra-arnwood"],
			["Playlist", "https://open.spotify.com/playlist/2mnCw9vonVQEFctKxTomE4"],

			["Appears in", "h"],
			["Another Starling", "https://archiveofourown.org/works/70562936"],

			["About", "h"],
			["I NEED TO WRITE THE ABOUT RAHHHHH", "n"]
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
			["Race", "Half-Zombie"],
			["Height", "174cm"],
			["Gender", "Male (he/him)"],

			["Artists", "h"],
			["NoahEvergreen", "https://www.youtube.com/@noahevergreen"],

			["Extras", "h"],
			["Playlist", "https://open.spotify.com/playlist/35Lr1HCcI2w0sTCEk6deaC"],

			["About", "h"],
			["I NEED TO WRITE THE ABOUT RAHHHHH", "n"]
		],
		colors: [
		],
	},
// Shpeele
	{
		title: ["t", "Shpeele"],
		angles: [
			["Shpeele Munch (AthyDrawz)", "https://copyparty.JustSpirit.dev/Public/Reftek/atShpeele.webp"],
			["Shpeele Pose (Noqueno)", "https://copyparty.JustSpirit.dev/Public/Reftek/nqShpeele.webp"]
		],
		angleToggles: [
			"Full",
			"Background"
		],
		outfits: [],
		info: [
			["Character Details", "h"],
			["Name", "Shpeele Bluedot"],
			["Age", "16"],
			["Birthday", "??/??"],
			["Race", "Hitsujimimi"],
			["Height", "148cm"],
			["Gender", "Female (she/her)"],

			["Artists", "h"],
			["AthyDrawz", "https://x.com/AthyDrawz"],
			["Noqueno", "https://x.com/siquesis"],

			["Extras", "h"],
			["Playlist", "https://open.spotify.com/playlist/6BUwgsd4rOJMUDlsivw32k"],

			["About", "h"],
			["I NEED TO WRITE THE ABOUT RAHHHHH", "n"]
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
			["Age", "??"],
			["Birthday", "??/??"],
			["Race", "Human"],
			["Height", "???"],
			["Gender", "Female (she/her)"],

			["Artists", "h"],
			["BlueSunfish", "https://bluesunfish.carrd.co"],

			["Extras", "h"],
			["Playlist", "???"],

			["About", "h"],
			["I NEED TO WRITE THE ABOUT RAHHHHH", "n"]

		],
		colors: [],
	},
// Vic
// Grace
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
const preloadAssets = true