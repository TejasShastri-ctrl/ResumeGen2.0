import { Sparkles } from 'lucide-react'
import React from 'react'

const ProfessionalSummaryForm = ({ data, onChange, setResumeData }) => {
    return (
        <div className='space-y-4'>
            <div className='flex items-center justify-between'>
                {/* left */}
                <div className='flex items-center justify-between'>
                    <h3 className='flex items-center gap-2 text-lg font-semibold to-gray-300'>
                        Professional Summary
                    </h3>
                    <p className='text-sm text-gray-500'>Add summary to your resume from here</p>
                

                <button className='flex items-center gap-2 px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors disabled:opacity-50'>
                    <Sparkles size={4} />
                    AI Enhance
                </button>
            </div>
            </div>
                {/* right */}
            <div className='mt-6'>
                <textarea name='' value={data || ""} onChange={(e) => onChange(e.target.value)} rows={7}id='' className="w-full p-3 px-4 mt-2 border text-sm
               border-gray-300 rounded-lg
               focus:ring focus:ring-blue-500
               focus:border-blue-500 outline-none
               transition-colors resize-none"
               placeholder='write a compelling summary that highlights your strengths and objectives'/>

               <p className='text-xs text-gray-500 max-w-4/5 mx-auto text-center'>
                Tip: Keep it concise(3-4 sentences). Focus on key parts
               </p>
            </div>
        </div>
    )
}

export default ProfessionalSummaryForm