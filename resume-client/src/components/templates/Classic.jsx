import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';

// Helper function for date formatting
const formatDate = (dateString) => {
  if (!dateString) return '';
  // Check if it's already formatted or simple text
  if (!Date.parse(dateString)) return dateString;
  
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short' }).format(date);
};

// Helper function to render a list of highlights/points
const renderHighlights = (highlights) => {
  if (!highlights || highlights.length === 0) return null;
  return (
    <ul className="text-sm ml-4 list-disc-outside text-gray-700 space-y-1 mt-1">
      {highlights.map((point, i) => (
        <li key={i}>{point}</li>
      ))}
    </ul>
  );
};

const Classic = ({ data, accentColor }) => {
  // Safe destructuring with default empty object to prevent crashes if data is null
  const { personal_info, experience, education, skills, project } = data || {};
  const summary = personal_info?.summary; 

  const hasData = (arr) => arr && arr.length > 0;

  return (
    <div className="h-full w-full bg-white p-12 font-serif text-gray-900 leading-normal">
      
      {/* --- HEADER --- */}
      <div className="text-center mb-6">
        
        {personal_info?.image && (
          <img 
            src={personal_info.image} 
            alt={`${personal_info.full_name || 'Profile'} photo`} 
            className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 shadow-md" 
            style={{ borderColor: accentColor }}
          />
        )}
        
        <h1 className="text-3xl font-bold uppercase tracking-wide mb-2" style={{ color: accentColor }}>
          {personal_info?.full_name}
        </h1>
        <p className="text-lg font-medium text-gray-700 mb-3 uppercase tracking-wider">
          {personal_info?.headline}
        </p>

        {/* Contact Info Bar */}
        <div className="flex flex-wrap justify-center items-center gap-4 text-sm text-gray-600 border-t border-b border-gray-200 py-2 mt-2">
          
          {personal_info?.phone && (
            <div className="flex items-center gap-1">
              <Phone size={14} />
              <span>{personal_info.phone}</span>
            </div>
          )}
          
          {personal_info?.email && (
            <div className="flex items-center gap-1">
              <Mail size={14} />
              <span>{personal_info.email}</span>
            </div>
          )}
          
          {personal_info?.location && ( 
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span>{personal_info.location}</span>
            </div>
          )}

          {personal_info?.website && (
            <div className="flex items-center gap-1">
              <Globe size={14} />
              <a href={personal_info.website} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">
                {new URL(personal_info.website).hostname}
              </a>
            </div>
          )}

          {personal_info?.linkedin && (
            <div className="flex items-center gap-1">
              <Linkedin size={14} />
              <a href={personal_info.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">
                LinkedIn
              </a>
            </div>
          )}

          {personal_info?.github && (
            <div className="flex items-center gap-1">
              <Github size={14} />
              <a href={personal_info.github} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">
                GitHub
              </a>
            </div>
          )}
        </div>
      </div>

      {/* --- SUMMARY --- */}
      {summary && (
        <section className="mb-6">
          <h3 
            className="text-sm font-bold uppercase border-b-2 mb-3 pb-1 tracking-wider"
            style={{ borderColor: accentColor }}
          >
            Professional Summary
          </h3>
          <p className="text-sm text-justify leading-relaxed">
            {summary}
          </p>
        </section>
      )}

      {/* --- EXPERIENCE --- */}
      {hasData(experience) && (
        <section className="mb-6">
          <h3 
            className="text-sm font-bold uppercase border-b-2 mb-4 pb-1 tracking-wider"
            style={{ borderColor: accentColor }}
          >
            Experience
          </h3>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <div key={exp.id || index}>
                <div className="flex justify-between items-baseline font-bold text-gray-800">
                  {/* Supports both 'role' (form) and 'position' (legacy data) */}
                  <h4 className="text-base">{exp?.role || exp?.position}</h4> 
                  <span className="text-sm italic font-normal text-gray-600">
                    {/* Supports both 'start_date' (form) and 'start' (legacy) */}
                    {formatDate(exp?.start_date || exp?.start)} – {(exp?.currentlyWorking || exp?.is_current) ? 'Present' : formatDate(exp?.end_date || exp?.end)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold" style={{ color: accentColor }}>
                    {exp?.company}
                  </span>
                  <span className="text-xs text-gray-500">
                    {exp?.location}
                  </span>
                </div>

                {exp?.description && (
                  <div className="text-sm text-gray-700 leading-relaxed mb-2 whitespace-pre-wrap">
                    {exp.description}
                  </div>
                )}

                {renderHighlights(exp?.highlights)}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* --- EDUCATION --- */}
      {hasData(education) && (
        <section className="mb-6">
          <h3 
            className="text-sm font-bold uppercase border-b-2 mb-4 pb-1 tracking-wider"
            style={{ borderColor: accentColor }}
          >
            Education
          </h3>
          <div className="space-y-4">
            {education.map((edu, index) => (
              <div key={edu.id || index} className="flex flex-col">
                <div className="flex justify-between items-baseline">
                  {/* Supports 'institution' (form) and 'institute' (legacy) */}
                  <h4 className="font-bold text-gray-800">{edu?.institution || edu?.institute}</h4>
                  <span className="text-sm italic text-gray-600">
                     {/* Added formatDate wrapper and correct keys */}
                    {formatDate(edu?.start_date || edu?.start)} – {formatDate(edu?.end_date || edu?.end || edu?.graduation_date)} 
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium" style={{ color: accentColor }}>
                    {edu?.degree}
                    {edu?.field && <span> in {edu.field}</span>}
                    
                    {/* Supports 'gpa' (form) and 'grade' (legacy) */}
                    {(edu?.gpa || edu?.grade) && <span className="text-sm text-gray-600 ml-2">({edu.gpa || edu.grade})</span>}
                  </span>
                </div>
                {renderHighlights(edu?.highlights)}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* --- PROJECTS --- */}
      {hasData(project) && (
        <section className="mb-6">
          <h3 
            className="text-sm font-bold uppercase border-b-2 mb-4 pb-1 tracking-wider"
            style={{ borderColor: accentColor }}
          >
            Projects
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            {project.map((proj, index) => (
              <div key={proj.id || index} className="border-l-2 pl-3" style={{ borderColor: '#e5e7eb' }}>
                <h4 className="font-bold text-sm text-gray-800 mb-1">
                  {proj?.name}
                </h4>
                {proj?.link && (
                  <p className="text-xs text-blue-500 hover:underline mb-1">
                    <a href={proj.link} target="_blank" rel="noopener noreferrer">
                      {new URL(proj.link).hostname}
                    </a>
                  </p>
                )}
                <p 
                  className="text-xs text-gray-600 leading-snug"
                >
                  {proj?.description}
                </p>
                {hasData(proj?.tech) && (
                    <p className="text-xs font-semibold text-gray-700 mt-1">
                        Tech: <span className="font-normal">{Array.isArray(proj.tech) ? proj.tech.join(', ') : proj.tech}</span>
                    </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* --- SKILLS --- */}
      {hasData(skills) && (
        <section>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {skills.map((skill, index) => {
              // COMPATIBILITY FIX: Handle both String ('Java') and Object ({name: 'Java'})
              const skillName = typeof skill === 'object' ? skill?.name : skill;
              const skillKey = (typeof skill === 'object' && skill?.id) ? skill.id : index;

              return (
                <div key={skillKey} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                  <span className="text-sm font-medium text-gray-700">
                    {skillName}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

    </div>
  );
};

export default Classic;