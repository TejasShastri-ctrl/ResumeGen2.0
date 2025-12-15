import React from 'react';
import { MapPin, Phone, Mail, Linkedin, Globe, Github, ExternalLink, Calendar } from 'lucide-react';

// --- HELPER FUNCTIONS (Same as Classic to ensure consistency) ---
const formatDate = (dateString) => {
  if (!dateString) return '';
  if (!Date.parse(dateString)) return dateString;
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short' }).format(date);
};

const Modern = ({ data, accentColor }) => {
  const { personal_info, experience, education, skills, project } = data;
  
  // Support both 'summary' top-level or nested in personal_info
  const summary = personal_info?.summary || data?.summary; 

  const hasData = (arr) => arr && arr.length > 0;

  return (
    <div className="h-full w-full bg-white p-8 font-sans text-gray-800 leading-relaxed">
      
      {/* --- HEADER SECTION --- */}
      <header className="border-b-2 pb-6 mb-8 flex items-center gap-6" style={{ borderColor: accentColor }}>
        
        {/* Profile Image */}
        {personal_info?.image && (
          <img 
            src={personal_info.image} 
            alt="Profile" 
            className="w-24 h-24 rounded-full object-cover border-2 shadow-sm flex-shrink-0"
            style={{ borderColor: accentColor }}
          />
        )}

        <div className="flex-grow">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-extrabold uppercase tracking-tight text-gray-900 mb-1">
                {personal_info?.full_name || `${personal_info?.firstName || ''} ${personal_info?.lastName || ''}`}
              </h1>
              <h2 className="text-lg font-medium tracking-wide" style={{ color: accentColor }}>
                {personal_info?.headline || personal_info?.jobTitle}
              </h2>
            </div>
          </div>
          
          {/* Contact Info Grid */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-3 text-sm text-gray-600">
            {personal_info?.phone && (
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-gray-400" />
                <span>{personal_info.phone}</span>
              </div>
            )}
            {personal_info?.email && (
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-gray-400" />
                <span>{personal_info.email}</span>
              </div>
            )}
            {personal_info?.location && (
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-gray-400" />
                <span>{personal_info.location || personal_info.address}</span>
              </div>
            )}
            {personal_info?.website && (
              <div className="flex items-center gap-2">
                <Globe size={14} className="text-gray-400" />
                <a href={personal_info.website} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">
                  {new URL(personal_info.website).hostname}
                </a>
              </div>
            )}
            {personal_info?.linkedin && (
              <div className="flex items-center gap-2">
                <Linkedin size={14} className="text-gray-400" />
                <a href={personal_info.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">
                  LinkedIn
                </a>
              </div>
            )}
            {personal_info?.github && (
              <div className="flex items-center gap-2">
                <Github size={14} className="text-gray-400" />
                <a href={personal_info.github} target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">
                  GitHub
                </a>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        
        {/* --- LEFT COLUMN (MAIN CONTENT) 8/12 --- */}
        <div className="col-span-8 space-y-8">
          
          {/* Summary */}
          {summary && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-3 text-gray-400 flex items-center gap-2">
                <span className="w-1 h-4 rounded-r-md" style={{ backgroundColor: accentColor }}></span>
                Professional Summary
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed text-justify">
                {summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {hasData(experience) && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-5 text-gray-400 flex items-center gap-2">
                <span className="w-1 h-4 rounded-r-md" style={{ backgroundColor: accentColor }}></span>
                Work Experience
              </h3>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <div key={index} className="relative pl-4 border-l-2 border-gray-100 hover:border-gray-200 transition-colors">
                    
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-bold text-gray-800 text-base">
                        {exp?.role || exp?.position || exp?.title}
                      </h4>
                      <span className="text-xs text-gray-500 font-medium whitespace-nowrap ml-2">
                         {formatDate(exp?.start || exp?.start_date)} - {(exp?.currentlyWorking || exp?.is_current) ? 'Present' : formatDate(exp?.end || exp?.end_date)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold" style={{ color: accentColor }}>
                        {exp?.company || exp?.companyName}
                      </span>
                      <span className="text-xs text-gray-400 italic">
                        {exp?.location || exp?.city}
                      </span>
                    </div>

                    {/* Description */}
                    {exp?.description && (
                       <div className="text-sm text-gray-600 leading-snug whitespace-pre-wrap">
                          {exp.description}
                       </div>
                    )}
                    
                    {/* Work Summary (HTML support for legacy) */}
                    {exp?.workSummary && (
                      <div 
                        className="text-sm text-gray-600 leading-snug rich-text-content"
                        dangerouslySetInnerHTML={{ __html: exp.workSummary }} 
                      />
                    )}

                    {/* Highlights (List support) */}
                    {exp?.highlights && exp.highlights.length > 0 && (
                       <ul className="list-disc list-outside ml-4 mt-2 space-y-1">
                          {exp.highlights.map((h, i) => (
                             <li key={i} className="text-sm text-gray-600 leading-snug">{h}</li>
                          ))}
                       </ul>
                    )}

                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {hasData(project) && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-gray-400 flex items-center gap-2">
                <span className="w-1 h-4 rounded-r-md" style={{ backgroundColor: accentColor }}></span>
                Projects
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {project.map((proj, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-sm text-gray-800">
                        {proj?.name || proj?.title}
                      </h4>
                      {proj?.link && (
                        <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-800 transition-colors">
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                    
                    <p className="text-sm text-gray-600 leading-snug mb-3">
                       {proj?.description}
                       {/* Legacy HTML support */}
                       {proj?.summary && <span dangerouslySetInnerHTML={{ __html: proj.summary }} />}
                    </p>

                    {/* Tech Stack Pills */}
                    {hasData(proj?.tech) && (
                      <div className="flex flex-wrap gap-2">
                        {proj.tech.map((t, i) => (
                          <span key={i} className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-white border border-gray-200 text-gray-500">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* --- RIGHT COLUMN (SIDEBAR) 4/12 --- */}
        <div className="col-span-4 space-y-8">
          
          {/* Education */}
          {hasData(education) && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-gray-400 flex items-center gap-2">
                 <span className="w-1 h-4 rounded-r-md" style={{ backgroundColor: accentColor }}></span>
                 Education
              </h3>
              <div className="space-y-5">
                {education.map((edu, index) => (
                  <div key={index}>
                    <h4 className="font-bold text-sm text-gray-800 leading-tight">
                        {edu?.school || edu?.universityName}
                    </h4>
                    <p className="text-xs font-bold mt-1" style={{ color: accentColor }}>
                      {edu?.degree}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <Calendar size={10} />
                      {edu?.start || edu?.startDate} - {edu?.end || edu?.endDate}
                    </p>
                    
                    {edu?.grade && (
                        <p className="text-xs text-gray-600 mt-1 font-medium">
                            Grade: {edu.grade}
                        </p>
                    )}

                    {edu?.description && (
                      <p className="text-xs text-gray-600 mt-2 line-clamp-3">
                        {edu.description}
                      </p>
                    )}
                     {/* Education Highlights */}
                     {edu?.highlights && edu.highlights.length > 0 && (
                       <ul className="list-disc list-inside mt-2 space-y-1">
                          {edu.highlights.map((h, i) => (
                             <li key={i} className="text-xs text-gray-600">{h}</li>
                          ))}
                       </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {hasData(skills) && (
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-gray-400 flex items-center gap-2">
                 <span className="w-1 h-4 rounded-r-md" style={{ backgroundColor: accentColor }}></span>
                 Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span 
                    key={index}
                    className="text-xs font-medium px-2 py-1.5 rounded-md bg-gray-100 text-gray-700"
                    style={{ 
                      borderBottom: `2px solid ${accentColor}`
                    }}
                  >
                    {skill?.name}
                  </span>
                ))}
              </div>
            </section>
          )}
          
        </div>
      </div>
    </div>
  );
};

export default Modern;