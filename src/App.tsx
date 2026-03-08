import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, 
  MessageSquare, 
  BookOpen, 
  FileText, 
  GraduationCap, 
  HelpCircle, 
  Search, 
  Mic, 
  Paperclip, 
  Send, 
  ChevronLeft, 
  LayoutDashboard,
  User,
  Settings,
  ArrowRight,
  TrendingUp,
  Users,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
  Plus,
  Volume2,
  Copy,
  Check,
  Loader2,
  Trash2
} from 'lucide-react';
import { Screen, Message, Character, HRCategory, Document } from './types';
import { generateHRResponse, analyzeDocument, textToSpeech } from './services/gemini';

// --- Components ---

const Onboarding = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(0);
  const steps = [
    {
      target: 'chat-button',
      title: 'الدردشة الذكية',
      content: 'ابدأ محادثة نصية مع الخبير أو المستشار للحصول على إجابات فورية ودقيقة لجميع استفساراتك.',
    },
    {
      target: 'call-button',
      title: 'الاتصال الهاتفي',
      content: 'يمكنك إجراء مكالمة صوتية والتحدث مباشرة مع المساعد الذكي لتجربة أكثر تفاعلية.',
    },
    {
      target: 'character-selection',
      title: 'تغيير الشخصية',
      content: 'اختر الشخصية التي تناسب احتياجاتك؛ الخبير للردود الرسمية والمستشار للنصائح العملية.',
    },
    {
      target: 'stats-button',
      title: 'لوحة التحكم',
      content: 'تابع إحصائيات استخدامك وحالة النظام المؤسسي من هنا.',
    }
  ];

  const currentStep = steps[step];
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0, height: 0 });

  useEffect(() => {
    const updateCoords = () => {
      const el = document.getElementById(currentStep.target);
      if (el) {
        const rect = el.getBoundingClientRect();
        setCoords({
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height
        });
      }
    };

    updateCoords();
    window.addEventListener('resize', updateCoords);
    return () => window.removeEventListener('resize', updateCoords);
  }, [step]);

  const next = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none overflow-hidden">
      {/* Backdrop with hole */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] transition-all duration-500"
        style={{
          clipPath: `polygon(
            0% 0%, 0% 100%, 100% 100%, 100% 0%, 
            ${coords.left}px 0%, 
            ${coords.left}px ${coords.top}px, 
            ${coords.left + coords.width}px ${coords.top}px, 
            ${coords.left + coords.width}px ${coords.top + coords.height}px, 
            ${coords.left}px ${coords.top + coords.height}px, 
            ${coords.left}px ${coords.top}px, 
            ${coords.left}px 0%
          )`
        }}
      />

      {/* Tooltip */}
      <motion.div 
        key={step}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="absolute z-[101] pointer-events-auto w-[280px] bg-white rounded-3xl p-6 shadow-2xl border border-blue-100"
        style={{
          top: coords.top + coords.height + 20 > window.innerHeight - 200 ? coords.top - 220 : coords.top + coords.height + 20,
          left: Math.max(20, Math.min(window.innerWidth - 300, coords.left + coords.width / 2 - 140))
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xs">
            {step + 1}
          </div>
          <h4 className="font-bold text-slate-900 arabic-text">{currentStep.title}</h4>
        </div>
        <p className="text-slate-600 text-sm mb-6 arabic-text leading-relaxed">
          {currentStep.content}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex gap-1">
            {steps.map((_, i) => (
              <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === step ? 'bg-blue-600 w-4' : 'bg-slate-200'} transition-all`} />
            ))}
          </div>
          <button 
            onClick={next}
            className="px-6 py-2 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-all active:scale-95 arabic-text"
          >
            {step === steps.length - 1 ? 'ابدأ الآن' : 'التالي'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 gradient-bg flex flex-col items-center justify-center text-white">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: [0.5, 1.1, 1], opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="bg-white/20 p-8 rounded-full backdrop-blur-xl mb-6"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Brain size={80} className="text-white" />
        </motion.div>
      </motion.div>
      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-4xl font-bold mb-2 arabic-text"
      >
        الخبير الذكي
      </motion.h1>
      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-white/80 arabic-text"
      >
        مساعدك الذكي لاستفسارات الموارد البشرية
      </motion.p>
    </div>
  );
};

const WelcomeScreen = ({ onStart }: { onStart: () => void }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md"
      >
        <div className="w-24 h-24 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-blue-200">
          <Brain size={48} className="text-white" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4 arabic-text">مرحباً بك في الخبير الذكي</h2>
        <p className="text-slate-600 mb-10 leading-relaxed arabic-text">
          منصة ذكاء اصطناعي لمساعدتك في فهم سياسات وإجراءات الموارد البشرية بسرعة ووضوح.
        </p>
        <div className="space-y-4 w-full">
          <button 
            onClick={onStart}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 arabic-text"
          >
            ابدأ الآن
          </button>
          <button className="w-full py-4 bg-white text-blue-600 border border-blue-100 rounded-2xl font-semibold text-lg hover:bg-blue-50 transition-all arabic-text">
            تعرف على التطبيق
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const HomeScreen = ({ 
  onNavigate, 
  character, 
  setCharacter 
}: { 
  onNavigate: (s: Screen) => void, 
  character: Character, 
  setCharacter: (c: Character) => void 
}) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24 transition-colors duration-300">
      {/* Header */}
      <div className="p-6 pt-12 flex items-center justify-between">
        <div>
          <p className="text-slate-500 arabic-text">مرحباً</p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white arabic-text">كيف يمكنني مساعدتك اليوم؟</h3>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('settings')}
            className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-all"
          >
            <Settings size={20} />
          </button>
          <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center overflow-hidden border-2 border-white dark:border-slate-800 shadow-sm">
            <img 
              src={`https://api.dicebear.com/7.x/bottts/svg?seed=${character === 'expert' ? 'expert' : 'consultant'}`} 
              alt="AI Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Main Actions Grid */}
      <div className="px-6 grid grid-cols-2 gap-4 mb-8">
        <button 
          id="chat-button"
          onClick={() => onNavigate('chat')}
          className="p-6 bg-blue-600 text-white rounded-3xl flex flex-col items-start gap-4 shadow-xl shadow-blue-100 group active:scale-95 transition-all"
        >
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <MessageSquare size={28} />
          </div>
          <div className="text-right">
            <h4 className="text-xl font-bold arabic-text">الدردشة</h4>
          </div>
        </button>

        <button 
          id="call-button"
          onClick={() => onNavigate('call')}
          className="p-6 bg-emerald-600 text-white rounded-3xl flex flex-col items-start gap-4 shadow-xl shadow-emerald-100 group active:scale-95 transition-all"
        >
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <Mic size={28} />
          </div>
          <div className="text-right">
            <h4 className="text-xl font-bold arabic-text">اتصال هاتفي</h4>
          </div>
        </button>

        <button 
          onClick={() => onNavigate('guide')}
          className="p-5 bg-white rounded-3xl border border-slate-100 flex flex-col items-start gap-3 shadow-sm hover:shadow-md transition-all active:scale-95"
        >
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
            <BookOpen size={22} />
          </div>
          <h4 className="font-bold text-slate-800 arabic-text">دليل الموظف</h4>
        </button>

        <button 
          onClick={() => onNavigate('search')}
          className="p-5 bg-white rounded-3xl border border-slate-100 flex flex-col items-start gap-3 shadow-sm hover:shadow-md transition-all active:scale-95"
        >
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <FileText size={22} />
          </div>
          <h4 className="font-bold text-slate-800 arabic-text">السياسات</h4>
        </button>

        <button className="p-5 bg-white rounded-3xl border border-slate-100 flex flex-col items-start gap-3 shadow-sm hover:shadow-md transition-all active:scale-95">
          <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
            <GraduationCap size={22} />
          </div>
          <h4 className="font-bold text-slate-800 arabic-text">التدريب</h4>
        </button>

        <button className="p-5 bg-white rounded-3xl border border-slate-100 flex flex-col items-start gap-3 shadow-sm hover:shadow-md transition-all active:scale-95">
          <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
            <HelpCircle size={22} />
          </div>
          <h4 className="font-bold text-slate-800 arabic-text">الأسئلة الشائعة</h4>
        </button>
      </div>

      {/* Character Selection */}
      <div className="px-6" id="character-selection">
        <h4 className="text-lg font-bold text-slate-800 mb-4 arabic-text">اختر الشخصية</h4>
        <div className="flex gap-4">
          <button 
            onClick={() => setCharacter('expert')}
            className={`flex-1 p-4 rounded-2xl border-2 transition-all flex items-center gap-3 ${character === 'expert' ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-white'}`}
          >
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden">
              <img src="https://api.dicebear.com/7.x/bottts/svg?seed=expert" alt="Expert" />
            </div>
            <span className={`font-bold arabic-text ${character === 'expert' ? 'text-blue-700' : 'text-slate-600'}`}>الخبير</span>
          </button>
          <button 
            onClick={() => setCharacter('consultant')}
            className={`flex-1 p-4 rounded-2xl border-2 transition-all flex items-center gap-3 ${character === 'consultant' ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-white'}`}
          >
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden">
              <img src="https://api.dicebear.com/7.x/bottts/svg?seed=consultant" alt="Consultant" />
            </div>
            <span className={`font-bold arabic-text ${character === 'consultant' ? 'text-blue-700' : 'text-slate-600'}`}>المستشار</span>
          </button>
        </div>
      </div>

      {/* Bottom Nav Mock */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 p-4 flex justify-around items-center">
        <button className="text-blue-600 flex flex-col items-center gap-1">
          <Brain size={24} />
          <span className="text-[10px] font-bold arabic-text">الرئيسية</span>
        </button>
        <button id="stats-button" onClick={() => onNavigate('dashboard')} className="text-slate-400 flex flex-col items-center gap-1 transition-colors">
          <LayoutDashboard size={24} />
          <span className="text-[10px] font-bold arabic-text">الإحصائيات</span>
        </button>
        <button onClick={() => onNavigate('documents')} className="text-slate-400 flex flex-col items-center gap-1 transition-colors">
          <FileText size={24} />
          <span className="text-[10px] font-bold arabic-text">المستندات</span>
        </button>
        <button className="text-slate-400 flex flex-col items-center gap-1">
          <User size={24} />
          <span className="text-[10px] font-bold arabic-text">حسابي</span>
        </button>
        <button className="text-slate-400 flex flex-col items-center gap-1">
          <Settings size={24} />
          <span className="text-[10px] font-bold arabic-text">الإعدادات</span>
        </button>
      </div>
    </div>
  );
};

const ChatScreen = ({ 
  onBack, 
  character, 
  setCharacter,
  selectedVoice,
  setSelectedVoice,
  onDocumentAnalyzed
}: { 
  onBack: () => void, 
  character: Character, 
  setCharacter: (c: Character) => void,
  selectedVoice: 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr',
  setSelectedVoice: (v: 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr') => void,
  onDocumentAnalyzed: (doc: Document) => void
}) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      text: character === 'expert' 
        ? "مرحباً بك. أنا 'الخبير'، مساعدك الرقمي المتقدم لشؤون الموارد البشرية. أنا هنا لتزويدك بمعلومات دقيقة وتحليلات مهنية مبنية على السياسات المعتمدة. كيف يمكنني خدمتك اليوم؟"
        : "أهلاً بك. أنا 'المستشار'، شريكك الاستراتيجي في رحلتك المهنية. يسعدني تقديم الدعم والمشورة لتمكينك وتحقيق تطلعاتك الوظيفية. كيف يمكنني مساعدتك في تطوير مسارك المهني اليوم؟", 
      sender: 'ai', 
      timestamp: new Date() 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachedFile, setAttachedFile] = useState<{ name: string, base64: string, mimeType: string, size: number } | null>(null);
  const [playingMessageId, setPlayingMessageId] = useState<string | null>(null);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'ar-SA';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0])
          .map((result: any) => result.transcript)
          .join('');
        setInput(transcript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('عذراً، متصفحك لا يدعم ميزة التعرف على الكلام.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement> | File) => {
    const file = e instanceof File ? e : e.target.files?.[0];
    if (!file) return;

    setStatus('جاري رفع الملف...');
    setUploadProgress(0);
    
    const reader = new FileReader();
    
    reader.onprogress = (event) => {
      if (event.lengthComputable) {
        const progress = Math.round((event.loaded / event.total) * 100);
        setUploadProgress(progress);
      }
    };

    reader.onloadstart = () => {
      setUploadProgress(10);
    };

    reader.onload = () => {
      setUploadProgress(100);
      const base64 = (reader.result as string).split(',')[1];
      setAttachedFile({
        name: file.name,
        base64,
        mimeType: file.type,
        size: file.size
      });
      setTimeout(() => {
        setStatus(null);
        setUploadProgress(0);
      }, 500);
    };

    reader.onerror = () => {
      setStatus('خطأ في قراءة الملف');
      setUploadProgress(0);
    };

    reader.readAsDataURL(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileChange(file);
    }
  };

  const handleSend = async () => {
    if (!input.trim() && !attachedFile) return;

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }

    const textToSend = attachedFile ? `${input} [المرفق: ${attachedFile.name}]` : input;
    const userMsg: Message = { id: Date.now().toString(), text: textToSend, sender: 'user', timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    
    const currentInput = input;
    const currentFile = attachedFile;
    
    setInput('');
    setAttachedFile(null);
    setIsTyping(true);

    try {
      let responseText = '';
      if (currentFile) {
        setStatus('جاري تحليل المستند...');
        responseText = await analyzeDocument(currentFile.base64, currentFile.mimeType, currentInput || "قم بتحليل هذا المستند", character) || '';
        onDocumentAnalyzed({
          id: Date.now().toString(),
          name: currentFile.name,
          type: currentFile.mimeType,
          size: currentFile.size,
          uploadDate: new Date(),
          analysisSummary: responseText.substring(0, 100) + (responseText.length > 100 ? '...' : '')
        });
      } else {
        setStatus('جاري التفكير...');
        responseText = await generateHRResponse(currentInput, character) || '';
      }
      
      const aiMsg: Message = { id: (Date.now() + 1).toString(), text: responseText || 'عذراً، حدث خطأ ما.', sender: 'ai', timestamp: new Date() };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg: Message = { id: (Date.now() + 1).toString(), text: 'عذراً، حدث خطأ في معالجة طلبك. يرجى المحاولة مرة أخرى.', sender: 'ai', timestamp: new Date() };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
      setStatus(null);
    }
  };

  const copyToClipboard = (text: string, msgId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMessageId(msgId);
    setTimeout(() => setCopiedMessageId(null), 2000);
  };

  const playTTS = async (text: string, msgId: string) => {
    if (playingMessageId === msgId) {
      if (audioRef.current) {
        audioRef.current.pause();
        setPlayingMessageId(null);
      }
      return;
    }

    setPlayingMessageId(msgId);
    const audioUrl = await textToSpeech(text, selectedVoice);
    if (audioUrl) {
      const audio = audioRef.current || new Audio();
      audio.src = audioUrl;
      audioRef.current = audio;
      
      audio.onended = () => setPlayingMessageId(null);
      audio.onerror = () => setPlayingMessageId(null);
      
      audio.play();
    } else {
      setPlayingMessageId(null);
    }
  };

  return (
    <div 
      className="flex flex-col h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative"
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      {/* Drag Overlay */}
      <AnimatePresence>
        {isDragging && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-blue-600/20 backdrop-blur-sm border-4 border-dashed border-blue-600 flex flex-col items-center justify-center pointer-events-none"
          >
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-2xl flex flex-col items-center gap-4">
              <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Paperclip size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white arabic-text">أفلت الملف هنا للرفع</h3>
              <p className="text-slate-500 dark:text-slate-400 arabic-text">يدعم ملفات PDF و Word والصور</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Header */}
      <div className="p-4 pt-12 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all text-slate-600 dark:text-slate-300">
            <ChevronLeft size={24} />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full overflow-hidden border border-blue-200 dark:border-blue-800">
              <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${character}`} alt="Avatar" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white arabic-text">{character === 'expert' ? 'الخبير الذكي' : 'المستشار الذكي'}</h4>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 arabic-text">متصل الآن</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
            <button 
              onClick={() => {
                setCharacter('expert');
                setSelectedVoice('Kore');
              }}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all arabic-text ${character === 'expert' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-400'}`}
            >
              الخبير
            </button>
            <button 
              onClick={() => {
                setCharacter('consultant');
                setSelectedVoice('Zephyr');
              }}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all arabic-text ${character === 'consultant' ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-400'}`}
            >
              المستشار
            </button>
          </div>
          
          <select 
            value={selectedVoice}
            onChange={(e) => setSelectedVoice(e.target.value as any)}
            className="text-[9px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 arabic-text text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="Kore">صوت أنثوي (كوري)</option>
            <option value="Zephyr">صوت أنثوي (زيفير)</option>
            <option value="Puck">صوت ذكوري (باك)</option>
            <option value="Charon">صوت ذكوري (شارون)</option>
            <option value="Fenrir">صوت ذكوري (فينرير)</option>
          </select>
        </div>
      </div>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`relative group max-w-[80%] p-4 rounded-3xl shadow-sm arabic-text ${
              msg.sender === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white border border-slate-100 dark:border-slate-800 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
            
            {msg.sender === 'ai' && (
              <div className="flex flex-col gap-1">
                <button 
                  onClick={() => playTTS(msg.text, msg.id)}
                  className={`p-2 rounded-full shadow-sm transition-all border active:scale-90 flex-shrink-0 ${
                    playingMessageId === msg.id 
                      ? 'bg-blue-600 text-white border-blue-600' 
                      : 'bg-white text-slate-400 border-slate-100 hover:text-blue-600 hover:border-blue-100'
                  }`}
                  title={playingMessageId === msg.id ? "إيقاف" : "استمع للرد"}
                >
                  {playingMessageId === msg.id ? (
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1] }} 
                      transition={{ repeat: Infinity, duration: 1 }}
                    >
                      <Volume2 size={16} />
                    </motion.div>
                  ) : (
                    <Volume2 size={16} />
                  )}
                </button>
                <button 
                  onClick={() => copyToClipboard(msg.text, msg.id)}
                  className={`p-2 rounded-full shadow-sm transition-all border active:scale-90 flex-shrink-0 ${
                    copiedMessageId === msg.id 
                      ? 'bg-green-500 text-white border-green-500' 
                      : 'bg-white text-slate-400 border-slate-100 hover:text-green-600 hover:border-green-100'
                  }`}
                  title="نسخ النص"
                >
                  {copiedMessageId === msg.id ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            )}
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-100 p-4 rounded-3xl rounded-tl-none flex gap-1 shadow-sm">
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1 }} className="w-2 h-2 bg-blue-600 rounded-full" />
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-2 h-2 bg-blue-600 rounded-full" />
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-2 h-2 bg-blue-600 rounded-full" />
            </div>
          </div>
        )}
      </div>

      {/* Status Indicator */}
      <AnimatePresence>
        {status && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="px-4 py-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2"
          >
            <div className="flex items-center gap-2">
              <Loader2 size={14} className="animate-spin text-blue-600 dark:text-blue-400" />
              <span className="text-xs text-blue-600 dark:text-blue-400 font-medium arabic-text">{status}</span>
              {uploadProgress > 0 && uploadProgress < 100 && (
                <span className="text-[10px] text-slate-400 font-mono ml-auto">{uploadProgress}%</span>
              )}
            </div>
            {uploadProgress > 0 && (
              <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${uploadProgress}%` }}
                  className="h-full bg-blue-600 dark:bg-blue-500"
                />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Area */}
      <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 pb-8">
        {attachedFile && (
          <div className="mb-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-between border border-blue-100 dark:border-blue-900/30">
            <div className="flex items-center gap-2 overflow-hidden">
              <FileText size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
              <span className="text-xs text-blue-700 dark:text-blue-300 truncate">{attachedFile.name}</span>
            </div>
            <button onClick={() => setAttachedFile(null)} className="text-blue-400 hover:text-blue-600">
              <X size={16} />
            </button>
          </div>
        )}
        <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 p-2 rounded-2xl border border-slate-100 dark:border-slate-700">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept=".pdf,.doc,.docx,.txt,image/*"
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-slate-400 hover:text-blue-600 transition-all"
          >
            <Paperclip size={20} />
          </button>
          <div className="flex-1 relative">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isListening ? "جاري الاستماع..." : "اكتب سؤالك هنا..."}
              className={`w-full bg-transparent border-none focus:ring-0 text-slate-800 dark:text-white arabic-text p-2 transition-all ${isListening ? 'placeholder-red-400' : ''}`}
            />
            {isListening && (
              <div className="absolute left-2 top-1/2 -translate-y-1/2 flex gap-0.5 items-center pr-2">
                <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-0.5 bg-red-500 rounded-full" />
                <motion.div animate={{ height: [8, 16, 8] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.1 }} className="w-0.5 bg-red-500 rounded-full" />
                <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.5, delay: 0.2 }} className="w-0.5 bg-red-500 rounded-full" />
              </div>
            )}
          </div>
          <button 
            onClick={toggleVoiceInput}
            className={`p-2 transition-all ${isListening ? 'text-red-500 animate-pulse' : 'text-slate-400 hover:text-blue-600'}`}
          >
            <Mic size={20} />
          </button>
          <button 
            onClick={handleSend}
            className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all active:scale-90"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

const SearchScreen = ({ onBack }: { onBack: () => void }) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const suggestions = ['الإجازات', 'التقييم السنوي', 'الترقيات', 'التدريب'];

  useEffect(() => {
    if (query) {
      setIsSearching(true);
      const timer = setTimeout(() => setIsSearching(false), 800);
      return () => clearTimeout(timer);
    }
  }, [query]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 pt-12 transition-colors duration-300">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 hover:bg-white dark:hover:bg-slate-800 rounded-full transition-all text-slate-600 dark:text-slate-300">
          <ChevronLeft size={24} />
        </button>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white arabic-text">البحث الذكي</h3>
      </div>

      <div className="relative mb-8">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث في سياسات الموارد البشرية..."
          className="w-full py-4 pr-12 pl-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 dark:text-white arabic-text"
        />
      </div>

      <div className="mb-8">
        <h4 className="text-slate-500 dark:text-slate-400 mb-4 arabic-text">اقتراحات البحث:</h4>
        <div className="flex flex-wrap gap-2">
          {suggestions.map(s => (
            <button 
              key={s} 
              onClick={() => setQuery(s)}
              className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-full text-slate-600 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-800 transition-all arabic-text"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isSearching ? (
          <motion.div 
            key="searching"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-12 gap-4"
          >
            <div className="flex gap-1">
              <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-2 h-2 bg-blue-600 rounded-full" />
              <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-blue-600 rounded-full" />
              <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-blue-600 rounded-full" />
            </div>
            <p className="text-slate-400 text-sm arabic-text">جاري البحث في قاعدة المعرفة...</p>
          </motion.div>
        ) : query && (
          <motion.div 
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center border border-blue-200 dark:border-blue-800">
                  <Brain size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-white arabic-text">نتيجة البحث</h4>
                  <span className="text-[10px] bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-full font-bold">Verified Policy</span>
                </div>
              </div>
              <span className="text-xs text-slate-400 font-mono">ID: HR-2024-{Math.floor(Math.random() * 900) + 100}</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed arabic-text">
              تخضع سياسة <span className="font-bold text-blue-600 dark:text-blue-400">{query}</span> لأحدث اللوائح المعتمدة في دليل الموارد البشرية لعام 2024. تهدف هذه السياسة إلى ضمان حقوق الموظف وتنظيم سير العمل بكفاءة عالية وفق المعايير العالمية.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 arabic-text">
                <CheckCircle2 size={16} className="text-green-500" />
                <span>تم التحديث في: 15 يناير 2024</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 arabic-text">
                <CheckCircle2 size={16} className="text-green-500" />
                <span>معتمد من الإدارة العليا</span>
              </div>
            </div>
            <button className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-100 dark:shadow-none transition-all active:scale-95 arabic-text">
              تحميل المستند الكامل (PDF)
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const GuideScreen = ({ onBack }: { onBack: () => void }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const categories: HRCategory[] = [
    { id: '1', title: 'الإجازات', icon: '🌴', color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400', description: 'كل ما يتعلق بأنواع الإجازات السنوية والمرضية والاضطرارية.', procedures: ['طلب إجازة عبر النظام', 'اعتماد المدير المباشر'], forms: ['نموذج طلب إجازة', 'نموذج عودة من إجازة'], status: 'updated' },
    { id: '2', title: 'الحضور والانصراف', icon: '⏱️', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400', description: 'ساعات العمل الرسمية، سياسة التأخير، والعمل الإضافي.', procedures: ['تسجيل البصمة', 'طلب استئذان'], forms: ['نموذج عمل إضافي'] },
    { id: '3', title: 'التقييم الوظيفي', icon: '🏆', color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400', description: 'معايير تقييم الأداء السنوي ونظام المكافآت المرتبط به.', procedures: ['التقييم الذاتي', 'مقابلة الأداء'], forms: ['نموذج تقييم الأداء'] },
    { id: '4', title: 'الترقيات', icon: '🚀', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400', description: 'شروط الاستحقاق للترقية والمسار الوظيفي للموظف.', procedures: ['التقديم على ترقية', 'اختبارات الكفاءة'], forms: ['طلب ترقية'] },
    { id: '5', title: 'الرواتب والبدلات', icon: '💵', color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400', description: 'تفاصيل الراتب الأساسي، البدلات، والاقتطاعات القانونية.', procedures: ['كشف الراتب الشهري', 'تحديث البيانات البنكية'], forms: ['طلب شهادة راتب'] },
    { id: '6', title: 'التدريب والتطوير', icon: '📚', color: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400', description: 'البرامج التدريبية المتاحة وخطط التطوير المهني.', procedures: ['التسجيل في دورة', 'تقييم التدريب'], forms: ['طلب تدريب خارجي'] },
    { id: '7', title: 'التأمين الصحي', icon: '🩺', color: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400', description: 'سياسة التأمين الصحي للموظفين وعائلاتهم.', procedures: ['إضافة تابع', 'طلب استرداد مالي'], forms: ['نموذج مطالبة طبية'], status: 'new' },
    { id: '8', title: 'سياسات العمل', icon: '📜', color: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400', description: 'سياسة العمل عن بعد، العمل المرن، وقواعد السلوك الوظيفي.', procedures: ['طلب عمل عن بعد', 'تحديث بيانات السكن'], forms: ['تعهد السلوك الوظيفي'] },
    { id: '9', title: 'مبادئ السلوك الوظيفي', icon: '🛡️', color: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400', description: 'مبادئ وقواعد السلوك المهني لموظفي جمارك دبي.', procedures: ['الالتزام بالزي الرسمي', 'تضارب المصالح'], forms: ['تعهد السرية'], status: 'new' },
  ];

  const filteredCategories = categories.filter(cat => 
    cat.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    cat.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 pt-12 pb-24 transition-colors duration-300">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 hover:bg-white dark:hover:bg-slate-800 rounded-full transition-all text-slate-600 dark:text-slate-300">
          <ChevronLeft size={24} />
        </button>
        <div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white arabic-text">مكتبة السياسات</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm arabic-text">قاعدة معرفة الموارد البشرية</p>
        </div>
      </div>

      <div className="relative mb-6">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="ابحث في الفئات..."
          className="w-full py-3 pr-12 pl-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 dark:text-white arabic-text"
        />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredCategories.map((cat) => (
          <motion.div 
            key={cat.id}
            whileHover={{ scale: 1.01 }}
            className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-start gap-4 relative overflow-hidden"
          >
            {cat.status === 'new' && (
              <div className="absolute top-0 left-0 bg-green-500 text-white text-[10px] px-3 py-1 rounded-br-2xl font-bold arabic-text shadow-sm">جديد</div>
            )}
            {cat.status === 'updated' && (
              <div className="absolute top-0 left-0 bg-blue-500 text-white text-[10px] px-3 py-1 rounded-br-2xl font-bold arabic-text shadow-sm">محدث</div>
            )}
            <div className={`text-3xl p-4 rounded-2xl flex-shrink-0 shadow-inner ${cat.color}`}>
              {cat.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-1 arabic-text truncate">{cat.title}</h4>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 arabic-text leading-relaxed line-clamp-2">{cat.description}</p>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-bold arabic-text hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">الإجراءات</button>
                <button className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-xs font-bold arabic-text hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">النماذج</button>
              </div>
            </div>
          </motion.div>
        ))}
        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400 arabic-text">لا توجد نتائج تطابق بحثك</p>
          </div>
        )}
      </div>
    </div>
  );
};

const DocumentsScreen = ({ 
  onBack, 
  documents, 
  onDelete 
}: { 
  onBack: () => void, 
  documents: Document[], 
  onDelete: (id: string) => void 
}) => {
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'size'>('date');
  const [searchTerm, setSearchTerm] = useState('');

  const sortedDocs = [...documents]
    .filter(doc => doc.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime();
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'size') return b.size - a.size;
      return 0;
    });

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 pt-12 pb-24 transition-colors duration-300">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 hover:bg-white dark:hover:bg-slate-800 rounded-full transition-all text-slate-600 dark:text-slate-300">
          <ChevronLeft size={24} />
        </button>
        <div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white arabic-text">إدارة المستندات</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm arabic-text">المستندات التي تم تحليلها</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 mb-6">
        <div className="relative">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ابحث في المستندات..."
            className="w-full py-3 pr-12 pl-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 dark:text-white arabic-text"
          />
        </div>
        
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          <span className="text-xs text-slate-500 arabic-text whitespace-nowrap">ترتيب حسب:</span>
          <button 
            onClick={() => setSortBy('date')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all arabic-text whitespace-nowrap ${sortBy === 'date' ? 'bg-blue-600 text-white' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800'}`}
          >
            التاريخ
          </button>
          <button 
            onClick={() => setSortBy('name')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all arabic-text whitespace-nowrap ${sortBy === 'name' ? 'bg-blue-600 text-white' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800'}`}
          >
            الاسم
          </button>
          <button 
            onClick={() => setSortBy('size')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all arabic-text whitespace-nowrap ${sortBy === 'size' ? 'bg-blue-600 text-white' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800'}`}
          >
            الحجم
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {sortedDocs.map((doc) => (
          <motion.div 
            key={doc.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-900 p-4 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center flex-shrink-0">
                <FileText size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-slate-900 dark:text-white arabic-text truncate">{doc.name}</h4>
                  <button 
                    onClick={() => onDelete(doc.id)}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-slate-500 dark:text-slate-400 arabic-text">
                  <span>{new Date(doc.uploadDate).toLocaleDateString('ar-EG')}</span>
                  <span>•</span>
                  <span>{formatSize(doc.size)}</span>
                  <span>•</span>
                  <span className="uppercase">{doc.type.split('/')[1] || doc.type}</span>
                </div>
                {doc.analysisSummary && (
                  <p className="mt-3 text-xs text-slate-600 dark:text-slate-400 arabic-text line-clamp-2 italic">
                    "{doc.analysisSummary}"
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {sortedDocs.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText size={40} className="text-slate-300" />
            </div>
            <p className="text-slate-400 arabic-text">لا توجد مستندات حالياً</p>
          </div>
        )}
      </div>
    </div>
  );
};

const DashboardScreen = ({ onBack, onNavigate }: { onBack: () => void, onNavigate: (s: Screen) => void }) => {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch('/api/dashboard/stats')
      .then(res => res.json())
      .then(data => setStats(data));
  }, []);

  if (!stats) return <div className="p-12 text-center arabic-text dark:text-white">جاري التحميل...</div>;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 pt-12 pb-24 transition-colors duration-300">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 hover:bg-white dark:hover:bg-slate-800 rounded-full transition-all text-slate-600 dark:text-slate-300">
          <ChevronLeft size={24} />
        </button>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white arabic-text">لوحة التحكم</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
            <MessageSquare size={18} />
            <span className="text-xs font-bold arabic-text">الاستفسارات اليومية</span>
          </div>
          <div className="text-3xl font-bold text-slate-900 dark:text-white">{stats.dailyQueries}</div>
          <div className="text-xs text-green-500 mt-1 flex items-center gap-1">
            <TrendingUp size={12} />
            <span>+12% عن أمس</span>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 mb-2">
            <Users size={18} />
            <span className="text-xs font-bold arabic-text">المستخدمين النشطين</span>
          </div>
          <div className="text-3xl font-bold text-slate-900 dark:text-white">{stats.activeUsers}</div>
          <div className="text-xs text-green-500 mt-1 flex items-center gap-1">
            <TrendingUp size={12} />
            <span>+5% عن أمس</span>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 mb-2">
            <CheckCircle2 size={18} />
            <span className="text-xs font-bold arabic-text">رضا الموظفين</span>
          </div>
          <div className="text-3xl font-bold text-slate-900 dark:text-white">%{stats.satisfaction}</div>
          <div className="text-xs text-emerald-500 mt-1 flex items-center gap-1">
            <CheckCircle2 size={12} />
            <span>ممتاز</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 p-6 rounded-3xl text-white mb-8">
        <h4 className="font-bold mb-4 arabic-text text-blue-400">حالة النظام المؤسسي</h4>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-400 arabic-text">Vector Database</span>
            <span className="text-xs font-bold text-green-400">Active (1,240 Docs)</span>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div className="bg-green-400 h-full w-[85%]"></div>
          </div>
          <div className="flex justify-between items-center pt-2">
            <span className="text-xs text-slate-400 arabic-text">LLM Engine (Gemini)</span>
            <span className="text-xs font-bold text-blue-400">Connected</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-400 arabic-text">Knowledge Base</span>
            <span className="text-xs font-bold text-blue-400">Synced (2m ago)</span>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm mb-8">
        <h4 className="font-bold text-slate-800 dark:text-white mb-4 arabic-text">أكثر الأسئلة تكراراً</h4>
        <div className="space-y-3">
          {stats.topQuestions.map((q: string, i: number) => (
            <div key={i} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <span className="text-sm text-slate-700 dark:text-slate-300 arabic-text">{q}</span>
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400">#{i + 1}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-600 p-6 rounded-3xl text-white shadow-xl shadow-blue-100 dark:shadow-none mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Brain size={24} />
          <h4 className="font-bold arabic-text">مقترحات الذكاء الاصطناعي</h4>
        </div>
        <div className="space-y-4">
          {stats.aiSuggestions.map((s: string, i: number) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <Plus size={14} />
              </div>
              <p className="text-sm text-white/90 arabic-text">{s}</p>
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={() => onNavigate('documents')}
        className="w-full p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl flex items-center justify-between shadow-sm group active:scale-95 transition-all mb-4"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center">
            <FileText size={24} />
          </div>
          <div className="text-right">
            <h4 className="font-bold text-slate-900 dark:text-white arabic-text">إدارة المستندات</h4>
            <p className="text-slate-500 dark:text-slate-400 text-xs arabic-text">عرض وحذف المستندات المحللة</p>
          </div>
        </div>
        <ArrowRight size={20} className="text-slate-400 group-hover:text-blue-600 transition-colors" />
      </button>

      <button 
        onClick={() => onNavigate('architecture')}
        className="w-full p-6 bg-slate-900 dark:bg-slate-900 border border-slate-800 text-white rounded-3xl flex items-center justify-between shadow-xl shadow-slate-200 dark:shadow-none group active:scale-95 transition-all"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center">
            <Settings size={24} />
          </div>
          <div className="text-right">
            <h4 className="font-bold arabic-text">بنية النظام</h4>
            <p className="text-slate-400 text-xs arabic-text">Enterprise AI Architecture</p>
          </div>
        </div>
        <ArrowRight size={20} className="text-slate-500 group-hover:text-white transition-colors" />
      </button>
    </div>
  );
};

// --- Main App ---

const VoiceCallScreen = ({ 
  onBack, 
  character, 
  setCharacter,
  selectedVoice,
  setSelectedVoice
}: { 
  onBack: () => void, 
  character: Character, 
  setCharacter: (c: Character) => void,
  selectedVoice: 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr',
  setSelectedVoice: (v: 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr') => void
}) => {
  const [status, setStatus] = useState<'idle' | 'calling' | 'connected' | 'listening' | 'speaking'>('calling');
  const [transcript, setTranscript] = useState('جاري الاتصال بالخبير...');
  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'ar-SA';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onresult = (event: any) => {
        const text = event.results[0][0].transcript;
        setTranscript(text);
        handleUserVoice(text);
      };

      recognition.onend = () => {
        if (status === 'listening') {
          // Keep listening if we are still in listening mode
          // recognition.start();
        }
      };

      recognitionRef.current = recognition;
    }

    const timer = setTimeout(() => {
      setStatus('connected');
      handleAIResponse("مرحباً بك في الخدمة الصوتية للخبير الذكي. كيف يمكنني مساعدتك اليوم؟");
    }, 2000);

    return () => {
      clearTimeout(timer);
      if (recognitionRef.current) recognitionRef.current.stop();
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  const handleUserVoice = async (text: string) => {
    setStatus('calling'); // Show thinking state
    setTranscript(text);
    try {
      const response = await generateHRResponse(text, character);
      handleAIResponse(response);
    } catch (error) {
      handleAIResponse("عذراً، حدث خطأ ما. يرجى المحاولة مرة أخرى.");
    }
  };

  const handleAIResponse = async (text: string) => {
    setStatus('speaking');
    setTranscript(text);
    const audioUrl = await textToSpeech(text, selectedVoice);
    if (audioUrl) {
      const audio = audioRef.current || new Audio();
      audio.src = audioUrl;
      audioRef.current = audio;
      audio.onended = () => {
        setStatus('listening');
        if (recognitionRef.current) recognitionRef.current.start();
      };
      audio.play();
    } else {
      setStatus('listening');
      if (recognitionRef.current) recognitionRef.current.start();
    }
  };

  const toggleMic = () => {
    if (status === 'listening') {
      if (recognitionRef.current) recognitionRef.current.stop();
      setStatus('idle');
    } else {
      setStatus('listening');
      if (recognitionRef.current) recognitionRef.current.start();
    }
  };

  return (
    <div className="min-h-screen gradient-bg flex flex-col items-center justify-between p-8 text-white">
      <div className="w-full flex justify-between items-center">
        <button onClick={onBack} className="p-3 bg-white/10 rounded-full backdrop-blur-md">
          <ChevronLeft size={24} />
        </button>
        
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-2 bg-white/10 p-1 rounded-2xl backdrop-blur-md border border-white/10">
            <button 
              onClick={() => {
                setCharacter('expert');
                setSelectedVoice('Kore');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all arabic-text ${character === 'expert' ? 'bg-white text-blue-600 shadow-lg' : 'text-white/60'}`}
            >
              الخبير
            </button>
            <button 
              onClick={() => {
                setCharacter('consultant');
                setSelectedVoice('Zephyr');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all arabic-text ${character === 'consultant' ? 'bg-white text-blue-600 shadow-lg' : 'text-white/60'}`}
            >
              المستشار
            </button>
          </div>

          <select 
            value={selectedVoice}
            onChange={(e) => setSelectedVoice(e.target.value as any)}
            className="text-[10px] bg-white/10 border border-white/20 rounded-xl px-3 py-1.5 arabic-text text-white focus:outline-none focus:ring-1 focus:ring-white/50 backdrop-blur-md"
          >
            <option value="Kore" className="text-slate-900">صوت أنثوي (كوري)</option>
            <option value="Zephyr" className="text-slate-900">صوت أنثوي (زيفير)</option>
            <option value="Puck" className="text-slate-900">صوت ذكوري (باك)</option>
            <option value="Charon" className="text-slate-900">صوت ذكوري (شارون)</option>
            <option value="Fenrir" className="text-slate-900">صوت ذكوري (فينرير)</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col items-center gap-8">
        <motion.div 
          animate={status === 'speaking' ? { scale: [1, 1.2, 1] } : {}}
          transition={{ repeat: Infinity, duration: 1 }}
          className="w-40 h-40 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-xl border border-white/30 shadow-2xl"
        >
          <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center overflow-hidden">
            <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${character}`} alt="Avatar" className="w-24 h-24" />
          </div>
        </motion.div>

        <div className="text-center space-y-2">
          <h3 className="text-2xl font-bold arabic-text">{character === 'expert' ? 'الخبير الذكي' : 'المستشار الذكي'}</h3>
          <p className="text-white/60 arabic-text">
            {status === 'calling' && 'جاري الاتصال...'}
            {status === 'connected' && 'متصل'}
            {status === 'speaking' && 'يتحدث الآن...'}
            {status === 'listening' && 'بانتظار سؤالك...'}
          </p>
        </div>

        <div className="max-w-xs bg-white/10 p-6 rounded-3xl backdrop-blur-md border border-white/10 text-center">
          <p className="arabic-text text-lg leading-relaxed">{transcript}</p>
        </div>
      </div>

      <div className="flex gap-8 mb-12">
        <button 
          onClick={toggleMic}
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-xl ${
            status === 'listening' ? 'bg-white text-blue-600 scale-110' : 'bg-white/10 text-white'
          }`}
        >
          {status === 'listening' ? (
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }}>
              <Mic size={32} />
            </motion.div>
          ) : (
            <Mic size={32} />
          )}
        </button>
        <button onClick={onBack} className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center shadow-xl shadow-red-500/40 active:scale-90 transition-all">
          <X size={32} />
        </button>
      </div>
    </div>
  );
};

const ArchitectureScreen = ({ onBack }: { onBack: () => void }) => {
  const layers = [
    { title: 'User Layer', items: ['الموظفون', 'المديرون', 'إدارة الموارد البشرية'], icon: <Users size={20} /> },
    { title: 'Experience Layer', items: ['تطبيق الهاتف', 'بوابة الويب', 'المساعد الصوتي'], icon: <LayoutDashboard size={20} /> },
    { title: 'API Layer', items: ['API Gateway', 'Microservices', 'Auth Service'], icon: <Settings size={20} /> },
    { title: 'AI Layer', items: ['Gemini LLM', 'NLP Engine', 'Knowledge Retrieval'], icon: <Brain size={20} /> },
    { title: 'Knowledge Base', items: ['دليل السياسات', 'التعاميم', 'الأسئلة الشائعة'], icon: <BookOpen size={20} /> },
    { title: 'Data Layer', items: ['Vector Database', 'PostgreSQL', 'File Storage'], icon: <FileText size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-900 p-6 pt-12 text-white overflow-y-auto pb-24">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-white/10 rounded-full">
          <ChevronLeft size={24} />
        </button>
        <h3 className="text-2xl font-bold arabic-text text-blue-400">بنية النظام المؤسسية</h3>
      </div>

      <div className="space-y-6">
        {layers.map((layer, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative"
          >
            <div className="flex items-center gap-4 mb-2">
              <div className="w-10 h-10 bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center border border-blue-500/30">
                {layer.icon}
              </div>
              <h4 className="font-bold text-lg text-blue-100">{layer.title}</h4>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 ml-5">
              <div className="flex flex-wrap gap-2">
                {layer.items.map((item, j) => (
                  <span key={j} className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs text-blue-300 arabic-text">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            {i < layers.length - 1 && (
              <div className="absolute left-5 top-12 bottom-[-24px] w-0.5 bg-gradient-to-b from-blue-500/50 to-transparent"></div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-12 p-6 bg-blue-600 rounded-3xl shadow-xl shadow-blue-900/20">
        <h4 className="font-bold mb-2 arabic-text">Enterprise RAG</h4>
        <p className="text-sm text-white/80 arabic-text leading-relaxed">
          يستخدم النظام تقنية Retrieval Augmented Generation لربط محرك الذكاء الاصطناعي بقاعدة بيانات السياسات والوثائق المؤسسية لضمان دقة الردود.
        </p>
      </div>
    </div>
  );
};

const SettingsScreen = ({ 
  onBack, 
  isDarkMode, 
  setIsDarkMode, 
  accentColor, 
  setAccentColor 
}: { 
  onBack: () => void, 
  isDarkMode: boolean, 
  setIsDarkMode: (v: boolean) => void,
  accentColor: string,
  setAccentColor: (v: string) => void
}) => {
  const colors = [
    { name: 'Blue', value: '#2563eb' },
    { name: 'Emerald', value: '#10b981' },
    { name: 'Violet', value: '#8b5cf6' },
    { name: 'Rose', value: '#f43f5e' },
    { name: 'Amber', value: '#f59e0b' },
    { name: 'Slate', value: '#475569' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 pt-12 transition-colors duration-300">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all text-slate-600 dark:text-slate-300">
          <ChevronLeft size={24} />
        </button>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white arabic-text">الإعدادات</h3>
      </div>

      <div className="space-y-6">
        {/* Dark Mode Toggle */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300">
                <Settings size={20} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white arabic-text">الوضع الداكن</h4>
                <p className="text-xs text-slate-500 arabic-text">تغيير مظهر التطبيق</p>
              </div>
            </div>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`w-14 h-8 rounded-full transition-all relative ${isDarkMode ? 'bg-blue-600' : 'bg-slate-200'}`}
            >
              <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${isDarkMode ? 'right-7' : 'right-1'}`} />
            </button>
          </div>
        </div>

        {/* Accent Color Selection */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <h4 className="font-bold text-slate-900 dark:text-white arabic-text mb-4">لون السمة</h4>
          <div className="grid grid-cols-3 gap-3">
            {colors.map((color) => (
              <button
                key={color.value}
                onClick={() => setAccentColor(color.value)}
                className={`h-12 rounded-2xl transition-all border-2 ${accentColor === color.value ? 'border-slate-900 dark:border-white scale-105' : 'border-transparent'}`}
                style={{ backgroundColor: color.value }}
              />
            ))}
          </div>
        </div>

        {/* Info Box */}
        <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-3xl border border-blue-100 dark:border-blue-900/30">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-blue-600 shrink-0" size={20} />
            <p className="text-sm text-blue-800 dark:text-blue-200 arabic-text leading-relaxed">
              يتم حفظ تفضيلاتك تلقائياً على هذا الجهاز لتوفير تجربة مخصصة في كل مرة تستخدم فيها التطبيق.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [character, setCharacter] = useState<Character>('expert');
  const [selectedVoice, setSelectedVoice] = useState<'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr'>('Kore');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [accentColor, setAccentColor] = useState('#2563eb');
  const [documents, setDocuments] = useState<Document[]>(() => {
    const saved = localStorage.getItem('hr_documents');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('hr_documents', JSON.stringify(documents));
  }, [documents]);

  const addDocument = (doc: Document) => {
    setDocuments(prev => [doc, ...prev]);
  };

  const deleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    const savedAccentColor = localStorage.getItem('accentColor') || '#2563eb';
    setIsDarkMode(savedDarkMode);
    setAccentColor(savedAccentColor);
    
    const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
    if (!hasSeenOnboarding && screen === 'home') {
      setShowOnboarding(true);
    }
  }, [screen]);

  useEffect(() => {
    localStorage.setItem('darkMode', isDarkMode.toString());
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('accentColor', accentColor);
    document.documentElement.style.setProperty('--accent-color', accentColor);
    // Generate a darker version for gradients (simplified)
    document.documentElement.style.setProperty('--accent-color-dark', accentColor + 'dd');
  }, [accentColor]);

  const completeOnboarding = () => {
    localStorage.setItem('hasSeenOnboarding', 'true');
    setShowOnboarding(false);
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl relative overflow-hidden">
      <AnimatePresence mode="wait">
        {screen === 'splash' && (
          <motion.div key="splash" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <SplashScreen onComplete={() => setScreen('welcome')} />
          </motion.div>
        )}

        {screen === 'welcome' && (
          <motion.div key="welcome" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <WelcomeScreen onStart={() => setScreen('home')} />
          </motion.div>
        )}

        {screen === 'home' && (
          <motion.div key="home" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <HomeScreen 
              onNavigate={setScreen} 
              character={character} 
              setCharacter={setCharacter} 
            />
          </motion.div>
        )}

        {screen === 'chat' && (
          <motion.div key="chat" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <ChatScreen 
              onBack={() => setScreen('home')} 
              character={character} 
              setCharacter={setCharacter}
              selectedVoice={selectedVoice}
              setSelectedVoice={setSelectedVoice}
              onDocumentAnalyzed={addDocument}
            />
          </motion.div>
        )}

        {screen === 'search' && (
          <motion.div key="search" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <SearchScreen onBack={() => setScreen('home')} />
          </motion.div>
        )}

        {screen === 'guide' && (
          <motion.div key="guide" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <GuideScreen onBack={() => setScreen('home')} />
          </motion.div>
        )}

        {screen === 'dashboard' && (
          <motion.div key="dashboard" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
            <DashboardScreen onBack={() => setScreen('home')} onNavigate={setScreen} />
          </motion.div>
        )}

        {screen === 'architecture' && (
          <motion.div key="architecture" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
            <ArchitectureScreen onBack={() => setScreen('dashboard')} />
          </motion.div>
        )}

        {screen === 'call' && (
          <motion.div key="call" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
            <VoiceCallScreen 
              onBack={() => setScreen('home')} 
              character={character} 
              setCharacter={setCharacter}
              selectedVoice={selectedVoice}
              setSelectedVoice={setSelectedVoice}
            />
          </motion.div>
        )}

        {screen === 'settings' && (
          <motion.div key="settings" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <SettingsScreen 
              onBack={() => setScreen('home')} 
              isDarkMode={isDarkMode}
              setIsDarkMode={setIsDarkMode}
              accentColor={accentColor}
              setAccentColor={setAccentColor}
            />
          </motion.div>
        )}

        {screen === 'documents' && (
          <motion.div key="documents" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <DocumentsScreen 
              onBack={() => setScreen('home')} 
              documents={documents}
              onDelete={deleteDocument}
            />
          </motion.div>
        )}
      </AnimatePresence>
      
      {showOnboarding && <Onboarding onComplete={completeOnboarding} />}
    </div>
  );
}
