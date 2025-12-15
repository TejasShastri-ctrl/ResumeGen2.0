import { Plus, Trash2Icon } from 'lucide-react' // Fixed: Added Trash2Icon
import React from 'react'

// Utility for IDs
const generateUniqueId = () => Math.random().toString(36).substring(2, 9);

const ProjectForm = ({ data, onChange }) => {

    const addProject = () => {
        const newProject = {
            id: generateUniqueId(), // Fixed: Added ID generation
            name: "",
            link: "", // Added to match Template
            tech: "", // Added to match Template
            description: ""
        }
        onChange([...data, newProject])
    }

    const removeProject = (idToRemove) => {
        // Fixed: Renamed variable 'edu' to 'proj' for clarity
        const updated = data.filter((proj) => proj.id !== idToRemove);
        onChange(updated);
    }

    const updateProject = (idToUpdate, field, value) => {
        const updated = data.map((proj) =>
            proj.id === idToUpdate
                ? { ...proj, [field]: value }
                : proj
        );
        onChange(updated);
    }

    return (
        <div className='space-y-6'>
            <div className='flex items-center justify-between'>
                <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-800'>
                    Projects
                </h3>

                <button onClick={addProject} className='flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors'>
                    <Plus size={16} />
                    Add Project
                </button>
            </div>
            <p className='text-sm text-gray-500'>Add project details to your resume.</p>

            <div className='space-y-4 mt-6'>
                {data.map((project, index) => (
                    <div key={project.id || index} className='p-4 border border-gray-200 rounded-lg space-y-3'>
                        <div className='flex justify-between items-start'>
                            <h4>Project #{index + 1}</h4>
                            <button
                                onClick={() => removeProject(project.id)}
                                className='text-red-500 hover:text-red-700 transition-colors'
                            >
                                <Trash2Icon size={16} />
                            </button>
                        </div>

                        <div className='grid md:grid-cols-2 gap-3'>
                            {/* Project Name */}
                            <input 
                                type='text' 
                                placeholder='Project Name' 
                                className='px-3 py-2 text-sm rounded-lg border border-gray-300 w-full'
                                value={project.name || ""}
                                onChange={(e) => updateProject(project.id, "name", e.target.value)}
                            />

                            {/* Project Link - Added */}
                            <input 
                                type='text' 
                                placeholder='Project Link (e.g. github.com/...)' 
                                className='px-3 py-2 text-sm rounded-lg border border-gray-300 w-full'
                                value={project.link || ""}
                                onChange={(e) => updateProject(project.id, "link", e.target.value)}
                            />

                            {/* Tech Stack - Added */}
                            <input 
                                type='text' 
                                placeholder='Tech Stack (e.g. React, Node.js)' 
                                className='px-3 py-2 text-sm rounded-lg border border-gray-300 w-full md:col-span-2'
                                value={project.tech || ""}
                                onChange={(e) => updateProject(project.id, "tech", e.target.value)}
                            />

                            {/* Description */}
                            <textarea 
                                rows={4} 
                                placeholder='Describe the project...' 
                                // Fixed: Added border classes and md:col-span-2
                                className='w-full px-3 py-2 text-sm rounded-lg border border-gray-300 resize-none md:col-span-2'
                                value={project.description || ""}
                                // Fixed: Updates 'description' instead of 'name'
                                onChange={(e) => updateProject(project.id, "description", e.target.value)}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ProjectForm