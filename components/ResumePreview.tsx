import React from 'react';
import { CVResult, TemplateStyle } from '../types';

interface ResumePreviewProps {
  data: CVResult;
  showCoverLetter?: boolean;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data, showCoverLetter = false }) => {
  const { cv_data, formatting, cover_letter } = data;
  const { css_guide } = formatting;
  const template = formatting.selected_template as TemplateStyle;

  const primaryStyle = { color: css_guide.primary_color };
  const primaryBgStyle = { backgroundColor: css_guide.primary_color };
  const borderColorStyle = { borderColor: css_guide.primary_color };

  const isTwoColumn = css_guide.layout === 'two_column' || template === TemplateStyle.MODERN || template === TemplateStyle.TECH;

  // Render Section Header with Template Specificity
  const SectionHeader = ({ title }: { title: string }) => {
    if (template === TemplateStyle.MINIMALIST) {
      return <h2 className="text-sm font-bold tracking-widest uppercase mb-4 text-center border-y py-1 border-slate-200">{title}</h2>;
    }
    if (template === TemplateStyle.BOLD) {
      return (
        <div className="flex items-center gap-4 mb-4">
          <h2 className="text-xl font-black uppercase whitespace-nowrap" style={primaryStyle}>{title}</h2>
          <div className="h-1 w-full" style={primaryBgStyle}></div>
        </div>
      );
    }
    if (template === TemplateStyle.EXECUTIVE) {
      return (
        <h2 className="text-lg font-serif-heading font-bold mb-3 pb-1 border-b italic" style={{ ...borderColorStyle, ...primaryStyle }}>{title}</h2>
      );
    }
    return (
      <h2 className="text-lg font-bold uppercase border-b-2 mb-3 pb-1" style={borderColorStyle}>{title}</h2>
    );
  };

  const RenderCV = () => (
    <div id="resume-preview" 
      className={`bg-white shadow-2xl min-h-[1100px] w-full max-w-[800px] mx-auto text-slate-800 transition-all duration-500
        ${template === TemplateStyle.BOLD ? 'p-12 border-t-[12px]' : 'p-8 sm:p-12'}
        ${template === TemplateStyle.ATS_OPTIMAL ? 'font-sans' : ''}
      `}
      style={{ 
        fontFamily: css_guide.font_body,
        borderTopColor: template === TemplateStyle.BOLD ? css_guide.primary_color : 'transparent'
      }}
    >
      {/* Contact Block - Using div to avoid repeated headers on multi-page print */}
      <div className={`mb-10 
        ${template === TemplateStyle.MINIMALIST ? 'text-center border-b pb-8' : ''}
        ${template === TemplateStyle.CREATIVE ? 'bg-slate-50 -mx-12 -mt-12 p-12 mb-12 border-b-4' : ''}
      `} style={{ borderBottomColor: template === TemplateStyle.CREATIVE ? css_guide.primary_color : 'transparent' }}>
        <h1 className={`font-bold tracking-tight leading-none mb-3
          ${template === TemplateStyle.BOLD ? 'text-6xl font-black italic uppercase' : 'text-4xl'}
          ${template === TemplateStyle.EXECUTIVE ? 'font-serif-heading text-5xl' : ''}
        `} 
        style={{ color: css_guide.primary_color, fontFamily: css_guide.font_headings }}>
          {cv_data.contact.name}
        </h1>
        <div className={`flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium
          ${template === TemplateStyle.MINIMALIST ? 'justify-center text-slate-400' : 'text-slate-600'}
        `}>
          <span className="flex items-center gap-1">{cv_data.contact.email}</span>
          <span className="flex items-center gap-1">{cv_data.contact.phone}</span>
          {cv_data.contact.linkedin && <span>{cv_data.contact.linkedin}</span>}
          {cv_data.contact.portfolio && <span>{cv_data.contact.portfolio}</span>}
        </div>
      </div>

      <div className={`grid gap-10 ${isTwoColumn ? 'grid-cols-12' : 'grid-cols-1'}`}>
        {/* Main Content */}
        <div className={isTwoColumn ? 'col-span-8' : ''}>
          <section className="mb-8">
            <SectionHeader title="Professional Profile" />
            <p className="text-slate-700 leading-relaxed text-justify whitespace-pre-wrap">{cv_data.professional_summary}</p>
          </section>

          <section className="mb-8">
            <SectionHeader title="Experience" />
            <div className="space-y-6">
              {cv_data.work_experience.map((exp, idx) => (
                <div key={idx} className="group">
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-1">
                    <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">{exp.job_title}</h3>
                    <span className="text-slate-500 font-bold text-xs uppercase bg-slate-100 px-2 py-0.5 rounded">{exp.duration}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2 italic text-slate-600 font-medium">
                    <span>{exp.company}</span>
                    <span className="text-xs">{exp.location}</span>
                  </div>
                  <ul className="list-disc list-outside ml-4 space-y-1.5 text-slate-700">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="pl-1 whitespace-pre-wrap">{ach}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-8">
            <SectionHeader title="Education" />
            <div className="space-y-4">
              {cv_data.education.map((edu, idx) => (
                <div key={idx} className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-900">{edu.degree}</h3>
                    <p className="text-slate-600 italic">{edu.institution}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-900">{edu.year}</p>
                    <p className="text-xs text-slate-400 uppercase">{edu.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar / Secondary Content */}
        <div className={isTwoColumn ? 'col-span-4' : ''}>
           <section className="mb-8">
            <SectionHeader title="Expertise" />
            <div className="space-y-5">
              {cv_data.skills.technical.length > 0 && (
                <div>
                  <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">Technical</h3>
                  <div className="flex flex-wrap gap-2">
                    {cv_data.skills.technical.map((s, i) => (
                      <span key={i} className="px-2 py-1 bg-slate-50 border border-slate-200 text-slate-700 text-[11px] font-bold rounded">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {cv_data.skills.tools.length > 0 && (
                <div>
                  <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">Workflow</h3>
                  <div className="flex flex-wrap gap-2">
                    {cv_data.skills.tools.map((s, i) => (
                      <span key={i} className="px-2 py-1 bg-blue-50 text-blue-700 text-[11px] font-bold rounded">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {cv_data.certifications.length > 0 && (
            <section className="mb-8">
              <SectionHeader title="Accolades" />
              <ul className="space-y-2">
                {cv_data.certifications.map((c, i) => (
                  <li key={i} className="text-slate-700 text-xs flex gap-2">
                    <span className="text-blue-500 font-bold">•</span>
                    {c}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {cv_data.projects.length > 0 && (
            <section className="mb-8">
              <SectionHeader title="Highlights" />
              <div className="space-y-3">
                {cv_data.projects.map((p, i) => (
                  <div key={i} className="text-xs p-3 bg-slate-50 rounded-lg border border-slate-100 text-slate-600 leading-relaxed italic whitespace-pre-wrap">
                    {p}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );

  const RenderCoverLetter = () => (
    <div id="cover-letter-preview" className="bg-white p-12 shadow-2xl min-h-[1100px] w-full max-w-[800px] mx-auto text-sm leading-relaxed mt-8" style={{ fontFamily: css_guide.font_body }}>
      {cover_letter && cover_letter.body_paragraphs.length > 0 ? (
        <div className="max-w-[600px] mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl font-bold uppercase tracking-tight mb-2" style={primaryStyle}>{cv_data.contact.name}</h1>
            <p className="text-slate-400 font-medium uppercase tracking-widest text-xs">
              {cv_data.contact.email} • {cv_data.contact.phone}
            </p>
          </div>
          
          <div className="mb-10 flex justify-between items-end border-b pb-4 border-slate-100">
            <div>
              <p className="font-bold text-slate-900">{cover_letter.date}</p>
              <p className="text-slate-500 whitespace-pre-line mt-1">{cover_letter.company_address}</p>
            </div>
          </div>

          <p className="mb-6 font-bold text-slate-900 text-lg">{cover_letter.salutation}</p>
          
          <div className="space-y-5 text-slate-700 leading-loose text-justify whitespace-pre-wrap">
            {cover_letter.body_paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-100">
            <p className="mb-6 text-slate-500">{cover_letter.closing}</p>
            <p className="font-bold text-xl" style={primaryStyle}>{cover_letter.signature}</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[800px] text-slate-400 space-y-4">
          <div className="bg-slate-50 p-6 rounded-full">
            <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <p className="font-bold">Cover Letter Not Generated</p>
          <p className="text-sm max-w-xs text-center">Upgrade to PRO or ensure you've provided a Job Description to generate a tailored cover letter.</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex flex-col items-center">
      {showCoverLetter ? <RenderCoverLetter /> : <RenderCV />}
    </div>
  );
};

export default ResumePreview;