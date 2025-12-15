import { Briefcase, Plus, SparklesIcon, Trash2Icon } from 'lucide-react'
import React from 'react'

const ExpForm = ({data, onChange}) => {

    const addExperience = () => {
        const newExperience = {
            company: "",
            position: "",
            start_date: "", // Consistent with field usage
            end_date: "",
            description: "",
            is_current: false
        }
        onChange([...data, newExperience])
    }

    const removeExperience = (index) => {
        const updated = data.filter((_, i) => i !== index);
        onChange(updated);
    }

    const updateExperience = (index, field, value) => {
        const updated = [...data];
        updated[index] = {...updated[index], [field]: value}
        onChange(updated);
    }

    return (
        <div className='space-y-6'>
            <div className='flex items-center justify-between'>
                <h3 className='flex items-center gap-2 text-lg font-semibold to-gray-300'>
                    Professional Experience
                </h3>
                
                {/* right */}
                <button onClick={addExperience} className='flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors'>
                    <Plus size={16} /> {/* Corrected icon size for visibility */}
                    Add experience
                </button>
            </div>
            <p className='text-sm text-gray-500'>Add experience to your resume from here</p>

            {data.length === 0 ? (
                <div className='text-center py-8 text-gray-500'>
                    <Briefcase className='w-12 h-12 mx-auto mb-3 text-gray-300' />
                    <p>No work exp added yet</p>
                    <p className='text-sm'>Click add exp to add exp</p>
                </div>
            ) : (
                <div className='space-y-4'>
                    {data.map((experience, index) => (
                        <div key={index} className='p-4 border border-gray-200 rounded-lg space-y-3'>
                            <div className='flex justify-between items-start'>
                                <h4>Experience #{index + 1}</h4>
                                <button onClick={() => removeExperience(index)} className='text-red-500 hover:text-red-700 transition-colors'>
                                    <Trash2Icon size={16} /> {/* Corrected icon size for visibility */}
                                </button>
                            </div>

                            <div className='grid md:grid-cols-2 gap-2'>
                                <input type='text' placeholder='company name' className='px-3 py-2 text-sm rounded-lg'
                                    value={experience.company || ""} onChange={(e) => updateExperience(index, "company", e.target.value)}
                                />

                                <input type='text' placeholder='Job Title' className='px-3 py-2 text-sm rounded-lg'
                                    value={experience.position || ""} onChange={(e) => updateExperience(index, "position", e.target.value)}
                                />

                                <input type='month' className='px-3 py-2 text-sm rounded-lg'
                                    value={experience.start_date || ""} 
                                    onChange={(e) => updateExperience(index, "start_date", e.target.value)} // <-- FIX APPLIED HERE: Changed "start_time" to "start_date"
                                />

                                <input type='month' className='px-3 py-2 text-sm rounded-lg disabled:bg-gray-100'
                                    disabled={experience.is_current}
                                    value={experience.end_date || ""} onChange={(e) => updateExperience(index, "end_date", e.target.value)}
                                />
                            </div>

                            <label className='flex items-center gap-2'>
                                <input type='checkbox' checked={experience.is_current || false}
                                    onChange={(e) => { updateExperience(index, "is_current", e.target.checked) }}
                                />
                                <span className='text-sm text-gray-700'>Currently working here</span>
                            </label>

                            <div className='space-y-2'>
                                <div className='flex items-center justify-between'>
                                    <label className='text-sm font-medium text-gray-700'>Job Description</label>
                                    <button className='flex items-center gap-1 px-2 py-1 text-xs  bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors disabled:opacity-50'>
                                        <SparklesIcon className='w-3 h-3' />
                                        Enhance with AI
                                    </button>
                                </div>

                                <textarea
                                    value={experience.description || ""}
                                    onChange={(e) => {
                                        updateExperience(index, "description", e.target.value)
                                    }}
                                    className='w-full text-sm px-3 py-2 rounded-lg resize-none'
                                    placeholder='Describe your key responsibilities and achievements'
                                />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default ExpForm