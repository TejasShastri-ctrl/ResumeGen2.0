import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { dummyData } from '../assets/asset';
import { ArrowLeftIcon, BriefcaseBusiness, ChevronLeft, ChevronRight, DownloadCloudIcon, EyeIcon, EyeOffIcon, FileTextIcon, FoldersIcon, GraduationCapIcon, Share2Icon, SparkleIcon, User, WorkflowIcon } from 'lucide-react';
import PersonalInfoForm from '../components/PersonalInfoForm';
import ResPreview from '../components/ResPreview';
import TempSelector from '../components/TempSelector';
import ColorPicker from '../components/ColorPicker';
import ProfessionalSummaryForm from '../components/ProfessionalSummaryForm';
import ExpForm from '../components/ExpForm';
import EducationForm from '../components/EducationForm';
import ProjectForm from '../components/ProjectForm';
import SkillsForm from '../components/SkillsForm';
import { useSelector } from 'react-redux';
import api from '../configs/api';
import toast from 'react-hot-toast';

const ResumeBuilder = () => {
  const { resumeId } = useParams();
  const {token} = useSelector(s => s.auth);
  const [activeSessionIndex, setASI] = useState(0);
  const [removeBG, setRemoveBG] = useState(false);

  const [resData, setResData] = useState({
    id: "",
    title: "",
    personal_info: {},
    experience: [],
    education: [],
    project: [],
    professional_summary: [],
    skills: [],
    template: "classic",
    accent_color: "#3B82F6",
    public: false
  })

  const loadExistingResume = async () => {
    try {
      const {data} = await api.get('/api/resumes/get' + resumeId, {headers :{Authorization: true}})
      if(data.resume) {
        setResData(data.resume);
        document.title = data.resume.title;
      }
    } catch(e) {
      console.log(e.message);
    }
  } 

  // FIXED: Added dependency array to prevent infinite loop
  useEffect(() => {
    loadExistingResume();
  }, [resumeId]);

  const sections = [
    { id: "personal", name: "Personal Info", icon: User },
    { id: "summary", name: "Summary", icon: FileTextIcon },
    { id: "experience", name: "Experience", icon: BriefcaseBusiness },
    { id: "education", name: "Education", icon: GraduationCapIcon },
    { id: "skills", name: "Skills", icon: WorkflowIcon },
    { id: "projects", name: "Projects", icon: SparkleIcon },
  ]

  const activeSession = sections[activeSessionIndex];


  const changeVisibility = async ( ) => {
    try {
      const formData = new FormData();
      formData.append("resumeId", resumeId);
      formData.append("resumeData", JSON.stringify({public: !resData.public}));

      // need to update in db too
      const {data} = await api.put(`/api/resumes/update`, formData, {headers: {Authorization: token}})

      setResData({...resData, public: !resData.public})
      toast.success(data.message)
    } catch(e) {
      console.log('error in change visibility')
    }
  }

  const handleShare = () => {
    const frontendURL = window.location.href.split('/app/')[[0]]; //base URL
    const resumeURL = frontendURL + '/view/' + resumeId;

    if(navigator.share) {
      navigator.share({url: resumeURL, text: "My Resume"})
    } else {
      alert('Sharing not supported on this browser')
    }
  }

  const saveResume = async() => {
    try {
      let updatedResumeData = structuredClone(resData); //huh
      if(typeof(resData.personal_info.image === 'object')) {
        delete updatedResumeData.personal_info.image;

        const formData = new FormData();
        formData.append('resumeId', resumeId);
        formData.append('resumeData', JSON.stringify(updatedResumeData));
        removeBG && formData.append("removeBackground", "yes");
        typeof resData.personal_info.image === 'object' && formData.append("image", resData.personal_info.image)

        const {data} = await api.put('/api/resumes/update', formData, {headers: {Authorization: token}})
        setResData(data.resume)
        toast.success(data.message);
      }
    } catch(e) {
      console.error("Error saving resume", e.message);
    }
  }

  const downloadResume = () => {
    window.print();
  }


  return (
    <div>
      <div className='max-w-7xl mx-auto px-4 py-6'>
        <Link to='/app' className='inline-flex gap-2 items-center text-slate-500 hover:text-slate-700 transition-all'>
          <ArrowLeftIcon className='size-4' />
          Back to dashboard
        </Link>
      </div>

      <div className='max-w-7xl mx-auto px-4 pb-8'>
        <div className='grid lg:grid-cols-12 gap-8'>
          {/* L Panel */}
          <div className='relative lg:col-span-5 rounded-lg overflow-hidden'>
            <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6 pt-1'>

              {/* Progress bar */}
              <div className='relative w-full h-1 mb-6 mt-4'>
                <hr className='absolute top-0 left-0 right-0 border-2 border-gray-200' />
                <hr className='absolute top-0 left-0 h-1 bg-gradient-to-r from-green-500 to-green-600 border-none transition-all duration-300'
                  style={{ width: `${(activeSessionIndex * 100) / (sections.length - 1)}%` }} />
              </div>

              {/* Section Nav */}
              <div className='flex justify-between items-center mb-6 border-b border-gray-300 py-1'>

                <div className='flex items-center gap-2'>
                  <TempSelector selectedTemplate={resData.template} onChange={(template) => setResData(prev => ({ ...prev, template }))} />
                  <ColorPicker selectedColor={resData.accent_color} onChange={(color) => setResData(prev => ({ ...prev, accent_color: color }))} />
                </div>

                <h2 className='font-bold text-lg'>{activeSession.name}</h2>
                <div className='flex items-center gap-2'>
                  {/* Prev Next Buttons */}
                  <button
                    onClick={() => setASI((prev) => Math.max(prev - 1, 0))}
                    className='flex items-center gap-1 p-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all disabled:opacity-50'
                    disabled={activeSessionIndex === 0}
                  >
                    <ChevronLeft className='size-4' />
                  </button>

                  <button
                    onClick={() => setASI((prev) => Math.min(prev + 1, sections.length - 1))}
                    className='flex items-center gap-1 p-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all disabled:opacity-50'
                    disabled={activeSessionIndex === sections.length - 1}
                  >
                    <ChevronRight className='size-4' />
                  </button>
                </div>
              </div>

              <div className='space-y-6'>
                {activeSession.id === 'personal' && (
                  <PersonalInfoForm
                    data={resData.personal_info}
                    onChange={(data) => setResData(prev => ({ ...prev, personal_info: data }))}
                    removeBG={removeBG}
                    setRemoveBG={setRemoveBG}
                  />
                )}
                {
                  activeSession.id === 'summary' && (
                    <ProfessionalSummaryForm
                      // The ProfessionalSummaryForm likely expects the current summary string for its value
                      data={resData.personal_info.summary || ''}
                      // CORRECTED: Safe nested state update for personal_info.summary
                      onChange={(data) => setResData(prev => ({
                        ...prev,
                        personal_info: {
                          ...prev.personal_info,
                          summary: data
                        }
                      }))}
                      setResumeData={setResData} // Retained for utility, though the custom onChange is cleaner
                    />
                  )
                }

                {
                  activeSession.id === 'experience' && (
                    <ExpForm data={resData.experience} onChange={(data) => setResData(prev => ({ ...prev, experience: data }))} />
                  )
                }

                {
                  activeSession.id === 'education' && (
                    <EducationForm data={resData.education} onChange={(data) => setResData(prev => ({ ...prev, education: data }))} />
                  )
                }

                {
                  activeSession.id === 'projects' && (
                    <ProjectForm data={resData.project} onChange={(data) => setResData(prev => ({ ...prev, project: data }))} />
                  )
                }

                {
                  activeSession.id === 'skills' && (
                    <SkillsForm data={resData.skills} onChange={(data) => setResData(prev => ({ ...prev, skills: data }))} />
                  )
                }
              </div>

              <button onClick={() => {toast.promise(saveResume, {loading: 'saving...'})}}
               className='text-green-600 bg-green-200 ring hoer:ring-green-400 transition-all rounded-md px-6 py-2 mt-6 text-sm'>
                Save Changes
              </button>

            </div>
          </div>

          {/* R Panel (Preview) */}
          <div className='lg:col-span-7 max-lg:mt-6'>
            <div className='relative w-full'>
              <div className='absolute bottom-3 left-0 right-0 flex items-center justify-end gap-2'>
                {resData.public && (
                  <button onClick={handleShare} className='flex items-center p-2 px-4 gap-2 text-cs bg-gradient-to-br from-blue-100 to-blue-200 text-blue-600 rounded-lg ring-blue-300 hover:ring transition-colors'>
                    <Share2Icon className='size-4' />
                  </button>
                )}
                <button onClick={changeVisibility} className='flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-purple-100 to-purple-200 text-purple-600 ring-purple-300 rounded-lg hover:ring transition-colors'>
                  {resData.public ? <EyeIcon className='size-4' /> : <EyeOffIcon className='size-4' />}
                  {resData.public ? "public" : "private"}
                </button>
                <button onClick={downloadResume} className='flex items-center gap-2 px-6 py-2 text-xs rounded-lg'>
                  <DownloadCloudIcon className='size-4' /> Download
                </button>
              </div>
            </div>
            <ResPreview data={resData} template={resData.template} accentColor={resData.accent_color} />
          </div>

        </div>
      </div>
    </div>
  )
}

export default ResumeBuilder