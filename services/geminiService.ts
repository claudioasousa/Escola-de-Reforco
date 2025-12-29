
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API using the environment variable directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a short summary of student performance for parents using Gemini.
 */
export const generateStudentSummary = async (studentName: string, performanceData: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analise o seguinte desempenho do aluno ${studentName}: ${performanceData}. Gere um resumo curto (3 frases) amigável para os pais, destacando pontos fortes e áreas que precisam de mais atenção no reforço escolar.`,
      config: {
        temperature: 0.7,
      },
    });
    // response.text is a property, not a method
    return response.text;
  } catch (error) {
    console.error("Erro ao gerar resumo Gemini:", error);
    return "Não foi possível gerar o resumo automático no momento.";
  }
};

/**
 * Suggests a study plan based on subjects and difficulty.
 */
export const suggestStudyPlan = async (subjects: string[], difficulty: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Sugira um plano de estudos simplificado para um aluno que tem dificuldades em: ${subjects.join(', ')}. Contexto: ${difficulty}. Foque em 3 passos práticos.`,
    });
    // response.text is a property, not a method
    return response.text;
  } catch (error) {
    console.error("Erro ao gerar plano de estudos:", error);
    return "Houve um erro ao sugerir o plano de estudos.";
  }
};
