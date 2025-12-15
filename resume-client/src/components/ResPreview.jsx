import React from 'react'

import Modern from './templates/Modern'
import Classic from './templates/Classic'

const ResPreview = ({data, template, accentColor, classes = ""}) => {

    const renderTemplate = () => {
        switch(template) {
            case "modern":
                return <Modern data={data} accentColor={accentColor}/>
            case "minimal":
                return <Minimal data={data} accentColor={accentColor}/>
            case "minimal-image":
                return <MinimalImage data={data} accentColor={accentColor}/>
            case "classic":
                return <Classic data={data} accentColor={accentColor}/>
            default:
                return <Classic data={data} accentColor={accentColor} />
        }
    }



  return (
    // Added 'shadow-lg' and 'bg-white' to make it look like a paper on the desk
    <div className='w-full bg-white shadow-lg rounded-sm'>
        <div id='resume-preview' className={"border border-gray-200 print:shadow-none print:border-none " + classes}>
            {renderTemplate()}
        </div>

        <style jsx>
            {`
                @page {
                    size: letter;
                    margin: 0;
                }
                @media print {
                    html, body {
                        width: 8.5in;
                        height: 11in;
                        overflow: hidden;
                    }
                    /* When printing, we remove the shadow/margin styling */
                    #resume-preview {
                        width: 100%;
                        border: none;
                        box-shadow: none;
                    }
                }
                body * {
                    visibility: visible;
                }
                
                /* FIXED SECTION BELOW */
                #resume-preview {
                    position: relative; /* Changed from absolute to relative */
                    /* lift: 0;  <-- REMOVED (Typo) */
                    /* top: 0;   <-- REMOVED (Not needed for relative) */
                    
                    width: 100%;
                    height: auto;
                    margin: 0;
                    padding: 0;
                    box-shadow: none !important; /* Managed by outer div */
                    border: none !important;
                }
            `}
        </style>
    </div>
  )
}

export default ResPreview