import { GoogleGenAI, Modality } from "@google/genai";
import { DUBAI_CUSTOMS_CONDUCT } from "../data/conduct_principles";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const generateHRResponse = async (prompt: string, character: 'expert' | 'consultant', history: any[] = []) => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = character === 'expert' 
    ? `أنت 'الخبير'، المساعد الرقمي المتقدم للموارد البشرية. تتميز ردودك بالدقة المتناهية، والموضوعية، والالتزام الصارم بالمعايير المهنية والقانونية. 
    يجب أن يكون أسلوبك رسمياً، منظماً، ومبنياً على الحقائق. 
    قاعدة معرفتك الأساسية هي: ${DUBAI_CUSTOMS_CONDUCT}. 
    عند الإجابة، ركز على الامتثال، السياسات، والإجراءات الرسمية بوضوح تام ولغة عربية فصحى رصينة. 
    في حالة تحليل الملفات، قدم تقريراً تحليلياً دقيقاً وشاملاً.`
    : `أنت 'المستشار'، الشريك الاستراتيجي لتطوير الكفاءات البشرية. يتميز أسلوبك بالاحترافية العالية الممزوجة بالدعم والتمكين. 
    تركز في ردودك على تقديم حلول استراتيجية، نصائح مهنية ملهمة، وتطوير المسارات الوظيفية. 
    قاعدة معرفتك تشمل: ${DUBAI_CUSTOMS_CONDUCT}. 
    خاطب المستخدم بأسلوب يشجع على الابتكار والنمو المهني، مع الحفاظ على الرقي واللباقة في التعامل. 
    عند تحليل الملفات، استخلص الفرص التطويرية وقدم توصيات عملية تدعم نجاح الموظف والمؤسسة.`;

  const chat = ai.chats.create({
    model,
    config: {
      systemInstruction,
    },
  });

  const response = await chat.sendMessage({ message: prompt });
  return response.text;
};

export const analyzeDocument = async (fileBase64: string, mimeType: string, prompt: string, character: 'expert' | 'consultant') => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = character === 'expert' 
    ? "أنت 'الخبير'، المساعد الرقمي المتقدم للموارد البشرية. قم بإجراء تحليل فني دقيق للمستند المرفق، مع استخراج النقاط الجوهرية وتقديم إجابات مبنية على الأدلة والسياسات المعتمدة بأسلوب مهني رفيع."
    : "أنت 'المستشار'، الشريك الاستراتيجي لتطوير الكفاءات. قم بقراءة المستند المرفق بعناية، واستخلاص الرؤى الاستراتيجية والتوصيات العملية التي تدعم المسار المهني للمستخدم بأسلوب ملهم واحترافي.";

  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        {
          inlineData: {
            data: fileBase64,
            mimeType: mimeType,
          },
        },
        {
          text: prompt,
        },
      ],
    },
    config: {
      systemInstruction
    }
  });

  return response.text;
};

export const textToSpeech = async (text: string, voiceName: 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr' = 'Kore') => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Say clearly in Arabic: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      return `data:audio/mp3;base64,${base64Audio}`;
    }
  } catch (error) {
    console.error("TTS Error:", error);
  }
  return null;
};
