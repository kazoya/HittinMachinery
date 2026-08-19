import type { KnowledgeAnswer } from "@/types";

export const sampleQuestions = [
  "من حطين للآلات؟",
  "ما مجال حطين للآلات؟",
  "كيف يعمل محرّك عطاءات معدات؟",
  "ماذا نعرف من الموقع فقط؟",
];

export const knowledgeAnswers: KnowledgeAnswer[] = [
  {
    id: "k1",
    question: "من حطين للآلات؟",
    answer: "حطين للآلات — حطين للآلات. المجال المعلن: آلات ومعدات صناعية حسب البطاقة. المصدر: https://hittinmachinery.com",
    citations: [{ title: "hittinmachinery.com", note: "صفحة عامة / من نحن كما فُحصت" }],
  },
  {
    id: "k2",
    question: "ما مجال حطين للآلات؟",
    answer: "آلات ومعدات صناعية حسب البطاقة — عرض معدة للمشروع — السعر بعد اعتماد مدير المبيعات",
    citations: [{ title: "hittinmachinery.com", note: "مجال معلن كما فُحص" }],
  },
  {
    id: "k3",
    question: "كيف يعمل محرّك عطاءات معدات؟",
    answer: "الاقتراح يظهر في اللوح. التنفيذ (سعر، عرض، زيارة) لا يتم إلا باعتماد مدير المبيعات. عرض معدة للمشروع — السعر بعد اعتماد مدير المبيعات",
    citations: [{ title: "هذا التصور", note: "صفحة المحرّك — بيانات تجريبية" }],
  },
  {
    id: "k4",
    question: "ماذا نعرف من الموقع فقط؟",
    answer: "النطاق من sales@. الموقع لم يستجب. لا نخلط مع شركة حطين للإطارات. أرقام اللوح تجريبية.",
    citations: [{ title: "hittinmachinery.com", note: "ما هو منشور فقط" }],
  },
];

export const fallbackKnowledgeAnswer: KnowledgeAnswer = {
  id: "fallback",
  question: "",
  answer: "لا إجابة من مصدر معتمد داخل هذا التصور. نعتذر بدل الاختراع. اسأل المبيعات أو راجع الموقع.",
  citations: [{ title: "قاعدة الصدق", note: "المصدر أو الاعتذار" }],
};
