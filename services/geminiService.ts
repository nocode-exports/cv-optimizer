
import { GoogleGenAI, Type } from "@google/genai";
import { CVResult, SubscriptionTier, TemplateStyle, PageLayout } from "../types";

export class GeminiService {
  async optimizeCV(
    inputText: string,
    jobDescription: string = "",
    template: TemplateStyle = TemplateStyle.PROFESSIONAL,
    tier: SubscriptionTier = SubscriptionTier.FREE,
    layout: PageLayout = PageLayout.RESUME_1
  ): Promise<CVResult> {
    const aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const modelName = tier === SubscriptionTier.PRO ? 'gemini-3-pro-preview' : 'gemini-3-flash-preview';
    
    const today = new Date().toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });

    // Map internal layout enum to descriptive length instructions
    const lengthMap = {
      [PageLayout.RESUME_1]: "CONCISE 1-PAGE Resume focused on high-level impact and current role.",
      [PageLayout.RESUME_2]: "DETAILED 2-PAGE Resume with expanded accomplishments and professional history.",
      [PageLayout.CV_3]: "STANDARD 3-PAGE Academic/Professional CV. Include deep project details, publications, and secondary roles.",
      [PageLayout.CV_4]: "EXTENSIVE 4-PAGE Full CV. Exhaustive detail on all projects, research, volunteering, and career history."
    };

    const maxOutputTokens = 20000; // Increased for potential 4-page outputs
    const thinkingBudget = tier === SubscriptionTier.PRO ? 2048 : 0;

    try {
      const response = await aiClient.models.generateContent({
        model: modelName,
        contents: `
          # ROLE
          Elite Career Consultant & ATS Specialist.

          # TASK
          Transform raw input into a professional, structured JSON for a Resume/CV and Cover Letter.
          
          # CURRENT CONTEXT
          Current Date: ${today}. Use this for the cover letter.

          # RULES
          1. STAR METHOD: Use impactful action verbs and quantifiable metrics.
          2. LENGTH GOAL: ${lengthMap[layout]}
          3. ATS SYNC: Keywords must align with Job Description (JD).
          4. NO TITLES: Do not include labels like "CURRICULUM VITAE" or "RESUME" inside fields.
          5. NO REPETITION: Ensure unique, non-repeating data points.
          6. COVER LETTER: Must use date ${today}. Persuasive and tailored. No document title.

          # INPUT
          RAW DATA: ${inputText.substring(0, 100000)}
          JD: ${jobDescription || 'Standard industry role.'}

          # CONFIG
          STYLE: ${template}
          TIER: ${tier}

          IMPORTANT: Respond ONLY with valid JSON.
        `,
        config: {
          responseMimeType: "application/json",
          maxOutputTokens,
          thinkingConfig: thinkingBudget > 0 ? { thinkingBudget } : undefined,
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              operation: { type: Type.STRING },
              tier: { type: Type.STRING },
              cv_data: {
                type: Type.OBJECT,
                properties: {
                  contact: {
                    type: Type.OBJECT,
                    properties: {
                      name: { type: Type.STRING },
                      email: { type: Type.STRING },
                      phone: { type: Type.STRING },
                      linkedin: { type: Type.STRING },
                      portfolio: { type: Type.STRING }
                    }
                  },
                  professional_summary: { type: Type.STRING },
                  core_competencies: { type: Type.ARRAY, items: { type: Type.STRING } },
                  work_experience: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        job_title: { type: Type.STRING },
                        company: { type: Type.STRING },
                        duration: { type: Type.STRING },
                        location: { type: Type.STRING },
                        achievements: { type: Type.ARRAY, items: { type: Type.STRING } },
                        relevance_score: { type: Type.NUMBER }
                      }
                    }
                  },
                  education: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        degree: { type: Type.STRING },
                        institution: { type: Type.STRING },
                        year: { type: Type.STRING },
                        location: { type: Type.STRING }
                      }
                    }
                  },
                  skills: {
                    type: Type.OBJECT,
                    properties: {
                      technical: { type: Type.ARRAY, items: { type: Type.STRING } },
                      soft: { type: Type.ARRAY, items: { type: Type.STRING } },
                      tools: { type: Type.ARRAY, items: { type: Type.STRING } },
                      languages: { type: Type.ARRAY, items: { type: Type.STRING } }
                    }
                  },
                  certifications: { type: Type.ARRAY, items: { type: Type.STRING } },
                  projects: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              },
              cover_letter: {
                type: Type.OBJECT,
                properties: {
                  date: { type: Type.STRING },
                  company_address: { type: Type.STRING },
                  salutation: { type: Type.STRING },
                  body_paragraphs: { type: Type.ARRAY, items: { type: Type.STRING } },
                  closing: { type: Type.STRING },
                  signature: { type: Type.STRING }
                }
              },
              formatting: {
                type: Type.OBJECT,
                properties: {
                  selected_template: { type: Type.STRING },
                  css_guide: {
                    type: Type.OBJECT,
                    properties: {
                      primary_color: { type: Type.STRING },
                      secondary_color: { type: Type.STRING },
                      font_headings: { type: Type.STRING },
                      font_body: { type: Type.STRING },
                      layout: { type: Type.STRING },
                      page_size: { type: Type.STRING },
                      one_page_optimized: { type: Type.BOOLEAN }
                    }
                  },
                  ats_notes: { type: Type.ARRAY, items: { type: Type.STRING } }
                }
              },
              optimization_metrics: {
                type: Type.OBJECT,
                properties: {
                  keyword_match: { type: Type.NUMBER },
                  suggested_improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
                  estimated_ats_score: { type: Type.STRING }
                }
              }
            }
          }
        }
      });

      const text = response.text || "";
      const jsonStart = text.indexOf('{');
      const jsonEnd = text.lastIndexOf('}') + 1;
      const cleanJson = text.slice(jsonStart, jsonEnd).trim();
      
      if (!cleanJson) throw new Error("AI returned empty result.");

      return JSON.parse(cleanJson) as CVResult;
    } catch (error: any) {
      console.error("Gemini Error:", error);
      throw new Error(error.message || "Optimization failed.");
    }
  }
}
