
import { TemplateStyle } from './types';

export const TEMPLATE_METADATA = [
  { id: TemplateStyle.PROFESSIONAL, name: 'Professional', color: '#2E5A88', description: 'Conservative & Trustworthy', isPremium: false },
  { id: TemplateStyle.MODERN, name: 'Modern', color: '#10B981', description: 'Clean & Contemporary', isPremium: false },
  { id: TemplateStyle.BOLD, name: 'Bold', color: '#DC2626', description: 'High-Impact Typography', isPremium: true },
  { id: TemplateStyle.MINIMALIST, name: 'Minimalist', color: '#000000', description: 'Pure & Simple', isPremium: false },
  { id: TemplateStyle.EXECUTIVE, name: 'Executive', color: '#5B21B6', description: 'Luxurious & High-Level', isPremium: true },
  { id: TemplateStyle.CREATIVE, name: 'Creative', color: '#06B6D4', description: 'Portfolio Focused', isPremium: true },
  { id: TemplateStyle.ACADEMIC, name: 'Academic', color: '#1E3A8A', description: 'Rigorous & Detailed', isPremium: false },
  { id: TemplateStyle.TECH, name: 'Tech', color: '#059669', description: 'Developer Friendly', isPremium: true },
  { id: TemplateStyle.INTERNATIONAL, name: 'International', color: '#4B5563', description: 'Neutral & Skills-First', isPremium: false },
  { id: TemplateStyle.ATS_OPTIMAL, name: 'ATS Optimal', color: '#334155', description: 'Bot-Friendly Text', isPremium: true },
];

export const CORE_LLM_PROMPT = `**ROLE:** Expert ATS-compliant CV/Resume Writer, Formatter, and Cover Letter Generator.

**CORE RULES:**
1. **STRICT NO HALLUCINATION:** Never add facts not in the CV. For missing sections, use placeholders like "[Add your certification here]".
2. **FORMAL TONE:** All CV content must maintain professional, third-person descriptive tone.
3. **JSON-ONLY OUTPUT:** Respond ONLY with valid JSON. No explanations.

**INPUT PROCESSING:**
- Mode 1: Parse uploaded text to extract sections.
- Mode 2: Improve provided fields.
- JD Analysis: Reorder experience and skills by relevance if JD is provided.

**OUTPUT STRUCTURE:**
Must strictly follow the specific JSON schema provided in the request instructions.`;
