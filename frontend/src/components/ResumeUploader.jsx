import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import { Upload, FileText, CheckCircle, AlertCircle, Loader } from 'lucide-react'
import axios from 'axios'
import { RESUME_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useSelector } from 'react-redux'

const ResumeUploader = () => {
  const [resumeFile, setResumeFile] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const { user } = useSelector(store => store.auth)

  useEffect(() => {
    if (user?.profile?.resume) {
      fetchAnalysis()
    }
  }, [user])

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file && (file.type === 'application/pdf' || file.name.endsWith('.pdf'))) {
      setResumeFile(file)
    } else {
      toast.error('Please upload a PDF file')
    }
  }

  const handleUpload = async () => {
    if (!resumeFile) {
      toast.error('Please select a file')
      return
    }

    setLoading(true)
    const formData = new FormData()
    formData.append('file', resumeFile)

    try {
      const res = await axios.post(`${RESUME_API_END_POINT}/upload`, formData, {
        withCredentials: true,
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      if (res.data.success) {
        toast.success('Resume uploaded successfully')
        setResumeFile(null)
        // Auto-analyze
        await analyzeResume()
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Upload failed')
    } finally {
      setLoading(false)
    }
  }

  const analyzeResume = async () => {
    setLoading(true)
    try {
      const res = await axios.post(`${RESUME_API_END_POINT}/analyze`, {}, {
        withCredentials: true
      })
      if (res.data.success) {
        setAnalysis(res.data.analysis)
        toast.success('Resume analyzed successfully')
      }
    } catch (error) {
      toast.error('Analysis failed')
    } finally {
      setLoading(false)
    }
  }

  const fetchAnalysis = async () => {
    try {
      const res = await axios.get(`${RESUME_API_END_POINT}/analysis`, {
        withCredentials: true
      })
      if (res.data.success && res.data.analysis) {
        setAnalysis(res.data.analysis)
      }
    } catch (error) {
      console.log('Error fetching analysis')
    }
  }

  return (
    <div className='bg-white rounded-lg border border-gray-200 p-6 max-w-2xl'>
      <h2 className='text-2xl font-bold mb-6 flex items-center gap-2'>
        <FileText className='h-6 w-6 text-purple-600' />
        AI Resume Analyzer
      </h2>

      {!user?.profile?.resume ? (
        <div className='space-y-4'>
          <div className='border-2 border-dashed border-purple-200 rounded-lg p-8 text-center hover:border-purple-400 transition'>
            <Upload className='h-12 w-12 text-purple-400 mx-auto mb-3' />
            <p className='text-gray-600 mb-4'>Upload your resume (PDF)</p>
            <input
              type='file'
              accept='.pdf'
              onChange={handleFileChange}
              className='hidden'
              id='resume-input'
            />
            <label htmlFor='resume-input'>
              <Button asChild variant='outline' className='cursor-pointer'>
                <span>Choose File</span>
              </Button>
            </label>
            {resumeFile && (
              <p className='text-sm text-green-600 mt-2'>{resumeFile.name}</p>
            )}
          </div>

          {resumeFile && (
            <Button 
              onClick={handleUpload}
              disabled={loading}
              className='w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700'
            >
              {loading && <Loader className='h-4 w-4 mr-2 animate-spin' />}
              {loading ? 'Uploading...' : 'Upload & Analyze'}
            </Button>
          )}
        </div>
      ) : (
        <div className='space-y-4'>
          <div className='flex items-center gap-3 p-3 bg-green-50 rounded-lg'>
            <CheckCircle className='h-5 w-5 text-green-600' />
            <span className='text-green-800'>Resume uploaded</span>
          </div>

          {analysis && (
            <div className='space-y-4'>
              {/* ATS Score */}
              <div className='bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg'>
                <h3 className='font-semibold text-gray-900 mb-2'>ATS Score</h3>
                <div className='flex items-end gap-4'>
                  <div className='text-4xl font-bold text-purple-600'>{analysis.atsScore}</div>
                  <div className='flex-1'>
                    <div className='w-full bg-gray-300 rounded-full h-2'>
                      <div
                        className='bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all'
                        style={{ width: `${analysis.atsScore}%` }}
                      />
                    </div>
                    <p className='text-xs text-gray-600 mt-1'>
                      {analysis.atsScore >= 80 ? 'Excellent' : analysis.atsScore >= 60 ? 'Good' : 'Needs improvement'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Skills */}
              {analysis.extractedSkills?.length > 0 && (
                <div>
                  <h3 className='font-semibold text-gray-900 mb-2'>Detected Skills</h3>
                  <div className='flex flex-wrap gap-2'>
                    {analysis.extractedSkills.map(skill => (
                      <span key={skill} className='px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm'>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommendations */}
              {analysis.recommendations?.length > 0 && (
                <div className='space-y-2'>
                  <h3 className='font-semibold text-gray-900'>Recommendations</h3>
                  {analysis.recommendations.map((rec, idx) => (
                    <div key={idx} className='flex gap-2 p-2 bg-blue-50 rounded'>
                      <AlertCircle className='h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5' />
                      <p className='text-sm text-blue-800'>{rec}</p>
                    </div>
                  ))}
                </div>
              )}

              <Button 
                onClick={analyzeResume}
                variant='outline'
                className='w-full'
                disabled={loading}
              >
                {loading ? 'Re-analyzing...' : 'Re-analyze'}
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ResumeUploader
