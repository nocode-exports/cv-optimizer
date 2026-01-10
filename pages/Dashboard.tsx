
import React, { useState, useRef, useEffect } from 'react';
import { LucideUpload, LucideSparkles, LucideDownload, LucideLayout, LucideFileText, LucideLoader2, LucideCheckCircle, LucideShieldAlert, LucideFileUp, LucideType, LucideX, LucideClock, LucideFiles, LucideHistory } from 'lucide-react';
import { GeminiService } from '../services/geminiService';
import { CVResult, SubscriptionTier, TemplateStyle, PageLayout } from '../types';
import { TEMPLATE_METADATA } from '../constants';
import ResumePreview from '../components/ResumePreview';

// PDF.js worker setup
if (typeof window !== 'undefined' && (window as any).pdfjsLib) {
  (window as any).pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

const Dashboard: React.FC = () => {
  const [inputMethod, setInputMethod] = useState<'paste' | 'upload'>('paste');
  const [inputText, setInputText] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateStyle>(TemplateStyle.PROFESSIONAL);
  const [tier, setTier] = useState<SubscriptionTier>(SubscriptionTier.FREE);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isReadingFile, setIsReadingFile] = useState(false);
  const [result, setResult] = useState<CVResult | null>(null);
  const [activeTab, setActiveTab] = useState<'cv' | 'cover'>('cv');
  const [error, setError] = useState<string | null>(null);
  const [processingTime, setProcessingTime] = useState(0);
  const [layout, setLayout] = useState<PageLayout>(PageLayout.RESUME_1);

  const geminiRef = useRef<GeminiService | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isProcessing) {
      setProcessingTime(0);
      timerRef.current = window.setInterval(() => {
        setProcessingTime(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isProcessing]);

  const extractTextFromPDF = async (data: ArrayBuffer): Promise<string> => {
    const pdfjsLib = (window as any).pdfjsLib;
    const loadingTask = pdfjsLib.getDocument({ data });
    const pdf = await loadingTask.promise;
    let fullText = '';
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map((item: any) => item.str).join(' ');
      fullText += pageText + '\n';
    }
    return fullText;
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setFileName(file.name);
    setIsReadingFile(true);
    setError(null);
    
    try {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const content = event.target?.result;
        if (file.type === 'application/pdf' && content instanceof ArrayBuffer) {
          const text = await extractTextFromPDF(content);
          setInputText(text.substring(0, 100000));
        } else if (typeof content === 'string') {
          setInputText(content.substring(0, 100000));
        }
        setIsReadingFile(false);
      };
      
      if (file.type === 'application/pdf') {
        reader.readAsArrayBuffer(file);
      } else {
        reader.readAsText(file);
      }
    } catch (err: any) {
      setError("Failed to read file. Please paste text manually.");
      setIsReadingFile(false);
    }
  };

  const handleOptimize = async () => {
    const trimmedInput = inputText.trim();
    if (!trimmedInput) {
      setError("Please provide your CV content first.");
      return;
    }
    
    setIsProcessing(true);
    setError(null);
    
    try {
      if (!geminiRef.current) {
        geminiRef.current = new GeminiService();
      }
      
      const data = await geminiRef.current.optimizeCV(
        trimmedInput.substring(0, 100000),
        jobDescription,
        selectedTemplate,
        tier,
        layout
      );
      setResult(data);
    } catch (err: any) {
      console.error("Optimization failed:", err);
      setError(err.message || "Optimization failed.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {!result ? (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-2xl border border-indigo-100 shadow-sm shadow-indigo-50">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                  <LucideFileUp className="w-6 h-6 text-indigo-600" />
                  Your Background
                </h2>
                <div className="flex bg-slate-100 p-1 rounded-lg">
                  <button 
                    onClick={() => setInputMethod('paste')}
                    className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${inputMethod === 'paste' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Paste Text
                  </button>
                  <button 
                    onClick={() => setInputMethod('upload')}
                    className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${inputMethod === 'upload' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Upload File
                  </button>
                </div>
              </div>

              {inputMethod === 'paste' ? (
                <textarea
                  className="w-full h-80 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none resize-none text-slate-700"
                  placeholder="Paste your existing resume content or raw career history here..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />
              ) : (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-80 border-2 border-dashed border-indigo-200 rounded-xl flex flex-col items-center justify-center bg-indigo-50/30 hover:bg-indigo-50 transition-all cursor-pointer group"
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept=".pdf,.txt,.docx"
                    onChange={handleFileUpload}
                  />
                  {isReadingFile ? (
                    <LucideLoader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
                  ) : fileName ? (
                    <>
                      <LucideCheckCircle className="w-10 h-10 text-emerald-500 mb-4" />
                      <p className="font-bold text-slate-900">{fileName}</p>
                      <button className="text-indigo-600 text-sm font-medium mt-2 hover:underline">Change file</button>
                    </>
                  ) : (
                    <>
                      <div className="bg-white p-4 rounded-full shadow-sm mb-4 group-hover:scale-110 transition-transform">
                        <LucideUpload className="w-8 h-8 text-indigo-600" />
                      </div>
                      <p className="font-bold text-slate-900">Click to upload CV</p>
                      <p className="text-slate-500 text-sm mt-1">Supports PDF, TXT (No length limit)</p>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="bg-white p-8 rounded-2xl border border-indigo-100 shadow-sm shadow-indigo-50">
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <LucideType className="w-6 h-6 text-indigo-600" />
                Target Job Description
              </h2>
              <textarea
                className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none resize-none text-slate-700"
                placeholder="Paste the Job Description to tailor your profile..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm shadow-indigo-50">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <LucideHistory className="w-5 h-5 text-indigo-600" />
                Length & Format
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-black uppercase text-slate-400 tracking-widest mb-2 block">Resume (1-2 Pages)</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => setLayout(PageLayout.RESUME_1)}
                      className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all ${layout === PageLayout.RESUME_1 ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-indigo-200'}`}
                    >
                      Concise (1p)
                    </button>
                    <button 
                      onClick={() => setLayout(PageLayout.RESUME_2)}
                      className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all ${layout === PageLayout.RESUME_2 ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-indigo-200'}`}
                    >
                      Detailed (2p)
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-black uppercase text-slate-400 tracking-widest mb-2 block">CV (3-4 Pages)</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={() => setLayout(PageLayout.CV_3)}
                      className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all ${layout === PageLayout.CV_3 ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-indigo-200'}`}
                    >
                      Standard (3p)
                    </button>
                    <button 
                      onClick={() => setLayout(PageLayout.CV_4)}
                      className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all ${layout === PageLayout.CV_4 ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-indigo-200'}`}
                    >
                      Extensive (4p)
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm shadow-indigo-50">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <LucideLayout className="w-5 h-5 text-emerald-600" />
                Visual Template
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {TEMPLATE_METADATA.map((tmpl) => (
                  <button
                    key={tmpl.id}
                    onClick={() => setSelectedTemplate(tmpl.id)}
                    className={`p-3 rounded-xl border text-left transition-all relative ${selectedTemplate === tmpl.id ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600' : 'border-slate-100 hover:border-indigo-200'}`}
                  >
                    <div className="w-full h-1.5 rounded-full mb-2" style={{ backgroundColor: tmpl.color }}></div>
                    <p className="text-xs font-bold text-slate-900 truncate">{tmpl.name}</p>
                    <p className="text-[9px] text-slate-500 truncate">{tmpl.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm shadow-indigo-50">
              <h3 className="font-bold text-slate-900 mb-4">Account Access</h3>
              <div className="flex gap-2 p-1 bg-slate-100 rounded-xl">
                <button 
                  onClick={() => setTier(SubscriptionTier.FREE)}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${tier === SubscriptionTier.FREE ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                >
                  Free
                </button>
                <button 
                  onClick={() => setTier(SubscriptionTier.PRO)}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${tier === SubscriptionTier.PRO ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                >
                  Pro
                </button>
              </div>
            </div>

            <button 
              onClick={handleOptimize}
              disabled={isProcessing || isReadingFile}
              className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-100
                ${isProcessing ? 'bg-slate-100 text-slate-400' : 'bg-indigo-600 text-white hover:bg-indigo-700'}
              `}
            >
              {isProcessing ? (
                <>
                  <LucideLoader2 className="w-6 h-6 animate-spin" />
                  Processing ({processingTime}s)
                </>
              ) : (
                <>
                  <LucideSparkles className="w-6 h-6 fill-white" />
                  Generate My Assets
                </>
              )}
            </button>
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-medium border border-red-100 flex items-start gap-2">
                <LucideShieldAlert className="w-5 h-5 shrink-0" />
                {error}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in duration-700">
          <div className="flex flex-col md:flex-row items-center justify-between bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm shadow-indigo-50 gap-6">
            <div className="flex items-center gap-6">
              <button 
                onClick={() => setResult(null)}
                className="bg-slate-100 hover:bg-slate-200 p-3 rounded-full transition-colors"
              >
                <LucideX className="w-6 h-6 text-slate-600" />
              </button>
              <div>
                <h2 className="text-xl font-bold text-slate-900">Expert Insights & Preview</h2>
                <div className="flex gap-4 mt-1">
                  <span className="text-sm font-bold text-emerald-600 flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-md">
                    <LucideCheckCircle className="w-4 h-4" />
                    ATS: {result.optimization_metrics.estimated_ats_score}
                  </span>
                  <span className="text-sm font-bold text-indigo-600 flex items-center gap-1 bg-indigo-50 px-2 py-0.5 rounded-md uppercase tracking-tighter">
                    <LucideClock className="w-4 h-4" />
                    {layout.replace('-', ' ')}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto no-print">
              <div className="flex bg-slate-100 p-1 rounded-xl w-full md:w-auto">
                <button 
                  onClick={() => setActiveTab('cv')}
                  className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${activeTab === 'cv' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                >
                  <LucideFileText className="w-4 h-4" />
                  CV
                </button>
                <button 
                  onClick={() => setActiveTab('cover')}
                  className={`flex-1 md:flex-none px-6 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${activeTab === 'cover' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
                >
                  <LucideLayout className="w-4 h-4" />
                  Cover Letter
                </button>
              </div>
              <button 
                onClick={handleDownloadPDF}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-100 shrink-0"
              >
                <LucideDownload className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </div>

          <div className="bg-indigo-50/20 p-8 rounded-3xl min-h-[1200px] border border-indigo-100/50">
            <ResumePreview data={result} showCoverLetter={activeTab === 'cover'} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
