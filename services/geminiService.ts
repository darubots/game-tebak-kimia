
import { GoogleGenAI, Type } from "@google/genai";
import type { Question } from '../types';
import { FALLBACK_QUESTIONS, QUESTIONS_PER_LEVEL } from '../constants';

let ai: GoogleGenAI | null = null;
if (process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
} else {
    console.warn("API_KEY environment variable not found. Using fallback data.");
}

const getLevelPrompt = (level: number): string => {
    switch (level) {
        case 1:
            return `Generate ${QUESTIONS_PER_LEVEL} multiple-choice questions for kids about the symbols of the first 10 elements (H to Ne). The clue is the symbol. Provide the correct element name and three plausible but incorrect element names as options.`;
        case 2:
            return `Generate ${QUESTIONS_PER_LEVEL} multiple-choice questions for kids about common element symbols like Na, K, Fe, Au, Ag. The clue is the symbol. Provide the correct element name and three plausible but incorrect element names as options.`;
        case 3:
            return `Generate ${QUESTIONS_PER_LEVEL} multiple-choice questions for kids about atomic numbers for elements 1-20. The clue is the atomic number. Provide the correct element name and three plausible but incorrect element names as options.`;
        case 4:
            return `Generate ${QUESTIONS_PER_LEVEL} multiple-choice questions for kids about element groups (e.g., Alkali Metal, Noble Gas, Halogen). The clue is the group name. Provide one correct element example and three incorrect element examples as options.`;
        case 5:
            return `Generate ${QUESTIONS_PER_LEVEL} multiple-choice questions for kids about element symbols with non-obvious names (e.g., Pb, W, Hg, Sn, U). The clue is the symbol. Provide the correct element name and three plausible but incorrect element names as options.`;
        default:
            return `Generate ${QUESTIONS_PER_LEVEL} multiple-choice questions for kids about the symbols of the first 10 elements. The clue is the symbol. Provide the correct element name and three plausible but incorrect element names as options.`;
    }
};

const getClueType = (level: number): 'symbol' | 'atomicNumber' | 'group' => {
    switch (level) {
        case 1:
        case 2:
        case 5:
            return 'symbol';
        case 3:
            return 'atomicNumber';
        case 4:
            return 'group';
        default:
            return 'symbol';
    }
};

const quizSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            clue: { type: Type.STRING, description: 'The question clue, like an element symbol or atomic number.' },
            options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'An array of 4 possible answers.'
            },
            correctAnswer: { type: Type.STRING, description: 'The correct answer from the options array.' }
        },
        required: ['clue', 'options', 'correctAnswer']
    }
};

export const generateLevelQuestions = async (level: number): Promise<Question[]> => {
    const clueType = getClueType(level);

    if (!ai) {
        console.log(`Gemini API not configured. Using fallback data for level ${level}.`);
        return FALLBACK_QUESTIONS[level].map(q => ({ ...q, clueType }));
    }

    const sessionKey = `chemquest_level_${level}`;
    try {
        const cachedData = sessionStorage.getItem(sessionKey);
        if (cachedData) {
            return JSON.parse(cachedData);
        }

        const prompt = getLevelPrompt(level);
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `${prompt} The response must be a JSON array of objects, where each object has "clue", "options" (an array of 4 strings), and "correctAnswer" keys.`,
            config: {
                responseMimeType: 'application/json',
                responseSchema: quizSchema,
            },
        });
        
        const text = response.text;
        const questionsData: Omit<Question, 'clueType'>[] = JSON.parse(text);
        
        const questionsWithClueType = questionsData.map(q => ({ ...q, clueType }));

        sessionStorage.setItem(sessionKey, JSON.stringify(questionsWithClueType));
        return questionsWithClueType;

    } catch (error) {
        console.error(`Error generating questions for level ${level}:`, error);
        console.log(`Using fallback data for level ${level}.`);
        return FALLBACK_QUESTIONS[level].map(q => ({ ...q, clueType }));
    }
};
