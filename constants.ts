
export const TOTAL_LEVELS = 5;
export const QUESTIONS_PER_LEVEL = 5;
export const TIME_PER_QUESTION = 15; // in seconds
export const STARS_TO_UNLOCK = 3;

// Fallback data in case Gemini API fails
export const FALLBACK_QUESTIONS: { [level: number]: any[] } = {
    1: [
        { clue: "H", options: ["Helium", "Hydrogen", "Hafnium", "Holmium"], correctAnswer: "Hydrogen" },
        { clue: "O", options: ["Oxygen", "Osmium", "Oganesson", "Gold"], correctAnswer: "Oxygen" },
        { clue: "C", options: ["Copper", "Calcium", "Carbon", "Cobalt"], correctAnswer: "Carbon" },
        { clue: "N", options: ["Neon", "Sodium", "Nitrogen", "Nickel"], correctAnswer: "Nitrogen" },
        { clue: "He", options: ["Hydrogen", "Helium", "Hafnium", "Holmium"], correctAnswer: "Helium" }
    ],
    2: [
        { clue: "Na", options: ["Natrium", "Sodium", "Nihonium", "Nitrogen"], correctAnswer: "Sodium" },
        { clue: "K", options: ["Krypton", "Kryptonite", "Potassium", "Kelvin"], correctAnswer: "Potassium" },
        { clue: "Fe", options: ["Fluorine", "Fermium", "Iron", "Francium"], correctAnswer: "Iron" },
        { clue: "Au", options: ["Silver", "Gold", "Aurum", "Argentum"], correctAnswer: "Gold" },
        { clue: "Ag", options: ["Argon", "Silver", "Gold", "Aganesson"], correctAnswer: "Silver" }
    ],
    3: [
        { clue: "1", options: ["Helium", "Hydrogen", "Lithium", "Oxygen"], correctAnswer: "Hydrogen" },
        { clue: "6", options: ["Carbon", "Nitrogen", "Oxygen", "Boron"], correctAnswer: "Carbon" },
        { clue: "8", options: ["Beryllium", "Boron", "Nitrogen", "Oxygen"], correctAnswer: "Oxygen" },
        { clue: "11", options: ["Sodium", "Magnesium", "Aluminum", "Neon"], correctAnswer: "Sodium" },
        { clue: "26", options: ["Cobalt", "Nickel", "Iron", "Manganese"], correctAnswer: "Iron" }
    ],
    4: [
        { clue: "Alkali Metal", options: ["Helium", "Lithium", "Calcium", "Oxygen"], correctAnswer: "Lithium" },
        { clue: "Noble Gas", options: ["Neon", "Nitrogen", "Fluorine", "Hydrogen"], correctAnswer: "Neon" },
        { clue: "Halogen", options: ["Oxygen", "Chlorine", "Sodium", "Argon"], correctAnswer: "Chlorine" },
        { clue: "Alkaline Earth Metal", options: ["Potassium", "Magnesium", "Boron", "Carbon"], correctAnswer: "Magnesium" },
        { clue: "Transition Metal", options: ["Aluminum", "Scandium", "Silicon", "Sulfur"], correctAnswer: "Scandium" }
    ],
    5: [
        { clue: "Pb", options: ["Lead", "Tin", "Polonium", "Potassium"], correctAnswer: "Lead" },
        { clue: "W", options: ["Tungsten", "Watt", "Wolfram", "Iron"], correctAnswer: "Tungsten" },
        { clue: "Hg", options: ["Hydrogen", "Mercury", "Helium", "Hygrogen"], correctAnswer: "Mercury" },
        { clue: "Sn", options: ["Tin", "Antimony", "Silicon", "Sodium"], correctAnswer: "Tin" },
        { clue: "U", options: ["Uranium", "Plutonium", "Unobtainium", "Ytterbium"], correctAnswer: "Uranium" }
    ]
};
