import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import dummyData from '../assets/asset';
import { ArrowLeftCircleIcon, Loader } from 'lucide-react';
import ResPreview from '../components/ResPreview';

const Preview = () => {

  const {resumeId} = useParams();
  const [resData, setResData] = useState(null);

  
  const [loading, setLoading] = useState(true);
  
  const loadResume = async() => {
    setResData(dummyData.find(resume => resume.id === resumeId || null));
    setLoading(false);
  }
  useEffect(() => {
    loadResume();
  }, [])

  return resData ? (
    <div className='bg-slate-100'>
      <div className='max-w-3xl mx-auto py-10'>
        <ResPreview data={resData} template={resData.template} accentColor={resData.accent_color} classes='py-4 bg-white'/>
      </div>
    </div>
  ) : (
    <div>
      {loading ? <Loader /> : (
        <div className='flex flex-col items-center justify-center h-screen'>
          <p className='text-center text-6xl text-slate-400 font-medium'>resume not found OR something went wrong</p>
          <a className='mt-6 bg-green-500 hover:bg-green-600 text-white rounded-full px-6 h-9 m-1 ring-offset-1 ring-1 ring-green-400 flex items-center trnasition-colors' href='/'>
            <ArrowLeftCircleIcon className='mr-2 size-4' /> Go to homepage
          </a>
        </div>

      )} 
    </div>
  )
}

export default Preview