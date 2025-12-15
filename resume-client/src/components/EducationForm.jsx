import { GraduationCapIcon, Plus, Trash2Icon } from 'lucide-react'
import React from 'react'

// Simple utility function to generate a unique ID for list stability
const generateUniqueId = () => Math.random().toString(36).substring(2, 9);

const EducationForm = ({data, onChange}) => {

    const addEducation = () => {
        const newEducation = {
            id: generateUniqueId(),
            institution: "",
            degree: "",
            field: "",
            start_date: "", // FIX: Use standard date fields
            end_date: "",   // FIX: Use standard date fields
            gpa: ""
        }
        onChange([...data, newEducation])
    }

    const removeEducation = (idToRemove) => {
        const updated = data.filter((edu) => edu.id !== idToRemove);
        onChange(updated);
    }

    const updateEducation = (idToUpdate, field, value) => {
        const updated = data.map((edu) => 
             edu.id === idToUpdate 
                ? {...edu, [field]: value}
                : edu
        );
        onChange(updated);
    }
 
    return (
        <div className='space-y-6'>
            <div className='flex items-center justify-between'>
                <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-800'>
                    Education
                </h3>
                
                <button onClick={addEducation} className='flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors'>
                    <Plus size={16} />
                    Add Educational Details
                </button>
            </div>
            <p className='text-sm text-gray-500'>Add educational details to your resume.</p>

            {data.length === 0 ? (
                <div className='text-center py-8 text-gray-500'>
                    <GraduationCapIcon className='w-12 h-12 mx-auto mb-3 text-gray-300' />
                    <p>No educational details added yet</p>
                    <p className='text-sm'>Click "Add Educational Details" to begin.</p>
                </div>
            ) : (
                <div className='space-y-4'>
                    {data.map((edu, index) => ( 
                        <div key={edu.id || index} className='p-4 border border-gray-200 rounded-lg space-y-3'> 
                            <div className='flex justify-between items-start'>
                                <h4>Education #{index + 1}</h4>
                                <button 
                                    onClick={() => removeEducation(edu.id)} 
                                    className='text-red-500 hover:text-red-700 transition-colors'
                                    aria-label={`Remove Education Entry ${index + 1}`}
                                >
                                    <Trash2Icon size={16} />
                                </button>
                            </div>

                            <div className='grid md:grid-cols-2 gap-2'>
                                {/* Institution */}
                                <input type='text' placeholder='Institution Name (e.g., IIT Delhi)' className='px-3 py-2 text-sm rounded-lg border border-gray-300 w-full'
                                    value={edu.institution || ""} 
                                    onChange={(e) => updateEducation(edu.id, "institution", e.target.value)}
                                />

                                {/* Degree */}
                                <input type='text' placeholder='Degree (e.g., B.Tech)' className='px-3 py-2 text-sm rounded-lg border border-gray-300 w-full'
                                    value={edu.degree || ""} 
                                    onChange={(e) => updateEducation(edu.id, "degree", e.target.value)}
                                />

                                {/* Field of Study */}
                                <input type='text' placeholder='Field of Study (e.g., Computer Science)' className='px-3 py-2 text-sm rounded-lg border border-gray-300 w-full'
                                    value={edu.field || ""} 
                                    onChange={(e) => updateEducation(edu.id, "field", e.target.value)}
                                />
                                
                                {/* Start Date (FIX: Replacing Graduation Date) */}
                                <input type='month' placeholder='Start Date' className='px-3 py-2 text-sm rounded-lg border border-gray-300 w-full disabled:bg-gray-100'
                                    value={edu.start_date || ""} 
                                    onChange={(e) => updateEducation(edu.id, "start_date", e.target.value)}
                                />

                                {/* End Date (FIX: Adding End Date) */}
                                <input type='month' placeholder='End Date / Graduation' className='px-3 py-2 text-sm rounded-lg border border-gray-300 w-full disabled:bg-gray-100'
                                    value={edu.end_date || ""} 
                                    onChange={(e) => updateEducation(edu.id, "end_date", e.target.value)}
                                />
                            </div>

                            {/* GPA */}
                            <input type='text' className='px-3 py-2 text-sm rounded-lg border border-gray-300 w-full'
                                value={edu.gpa || ""} 
                                placeholder='Cumulative Grade Point (e.g., 8.5 CGPA or 3.8 GPA)'
                                onChange={(e) => updateEducation(edu.id, "gpa", e.target.value)}
                            />

                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default EducationForm