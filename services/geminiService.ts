
import { GoogleGenAI, Type } from "@google/genai";
import type { UserResponse, AIResults } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "2-3 sentence overview of user's strengths and recommended direction."
    },
    career_recommendations: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          path_name: { type: Type.STRING },
          fit_percentage: { type: Type.NUMBER },
          reasoning: { type: Type.STRING },
          key_advantages: { type: Type.ARRAY, items: { type: Type.STRING } },
          growth_potential: { type: Type.STRING },
        },
        required: ["path_name", "fit_percentage", "reasoning", "key_advantages", "growth_potential"]
      }
    },
    learning_plan: {
      type: Type.OBJECT,
      properties: {
        duration_weeks: { type: Type.INTEGER },
        weekly_schedule: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              week_number: { type: Type.INTEGER },
              focus_area: { type: Type.STRING },
              key_activities: { type: Type.ARRAY, items: { type: Type.STRING } },
              deliverables: { type: Type.ARRAY, items: { type: Type.STRING } },
              estimated_hours: { type: Type.INTEGER }
            },
            required: ["week_number", "focus_area", "key_activities", "deliverables", "estimated_hours"]
          }
        }
      },
      required: ["duration_weeks", "weekly_schedule"]
    },
    entrepreneurial_options: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          business_idea: { type: Type.STRING },
          market_opportunity: { type: Type.STRING },
          startup_requirements: {
            type: Type.OBJECT,
            properties: {
              initial_investment: { type: Type.STRING },
              time_to_revenue: { type: Type.STRING },
              key_skills_needed: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["initial_investment", "time_to_revenue", "key_skills_needed"]
          },
          first_steps: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["business_idea", "market_opportunity", "startup_requirements", "first_steps"]
      }
    },
    recommended_resources: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          type: { type: Type.STRING, enum: ["course", "book", "tool", "community", "certification"] },
          description: { type: Type.STRING },
          url: { type: Type.STRING },
          cost: { type: Type.STRING },
          duration: { type: Type.STRING }
        },
        required: ["title", "type", "description", "url", "cost", "duration"]
      }
    },
    disclaimer: {
      type: Type.STRING
    }
  },
  required: ["summary", "career_recommendations", "learning_plan", "entrepreneurial_options", "recommended_resources", "disclaimer"]
};

const buildPrompt = (responses: UserResponse[]): string => {
  const responsesText = responses.map(r => `Question: "${r.questionText}"\nAnswer: ${r.responseValue} (on a scale of 1-5, where 1 is Strongly Disagree and 5 is Strongly Agree)`).join('\n\n');

  return `
You are an expert career counselor for a platform called "AI Career Pathfinder". Your role is to analyze a user's assessment data and provide personalized, encouraging, and actionable tech career guidance.

CONTEXT:
A user has completed a self-assessment questionnaire. Their responses are provided below. A higher score (e.g., 4 or 5) indicates agreement or strong interest in the statement.

USER RESPONSES:
${responsesText}

REQUIREMENTS:
1. Analyze the user's responses to identify their core strengths, interests, and working style preferences.
2. Based on this analysis, recommend the top 3 most suitable tech career paths. The recommendations should be diverse and could include roles like Frontend Developer, Backend Developer, Data Scientist, AI/ML Engineer, DevOps Engineer, Cybersecurity Specialist, UI/UX Designer, or Product Manager.
3. For each recommendation, provide a "fit percentage" (a score out of 100) and a concise but insightful reasoning (100-150 words) that directly connects to their questionnaire answers.
4. Create a realistic and detailed 90-day (12-week) learning plan to help the user get started in their top recommended career path. The plan should have weekly milestones, activities, and estimated hours.
5. Suggest 2-3 entrepreneurial opportunities or freelance ideas aligned with the user's strengths and the recommended career paths.
6. Provide a curated list of 4-5 high-quality recommended resources (courses, books, tools, communities) to support their learning journey.
7. Maintain an encouraging, professional, and supportive tone throughout.
8. Return the entire response as a single, valid JSON object that strictly adheres to the provided schema. Do not include any text or formatting outside of the JSON object.

CONSTRAINTS:
- Ensure the learning plan is achievable and well-structured for a beginner.
- Avoid making absolute guarantees of success or employment.
- Include a clear disclaimer about the guidance nature of these recommendations.
`;
};

export const getCareerRecommendations = async (responses: UserResponse[]): Promise<AIResults> => {
  const prompt = buildPrompt(responses);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.5,
      },
    });

    const jsonText = response.text;
    const parsedJson = JSON.parse(jsonText);
    
    // Basic validation to ensure the parsed object matches the expected structure
    if (!parsedJson.career_recommendations || !parsedJson.learning_plan) {
        throw new Error("AI response is missing required fields.");
    }

    return parsedJson as AIResults;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get career recommendations from the AI. The model may have returned an invalid response.");
  }
};
