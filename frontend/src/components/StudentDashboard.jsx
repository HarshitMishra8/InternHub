import React, { useEffect, useState } from 'react'
import { Card } from './ui/card'
import { Button } from './ui/button'
import { FileText, Zap, TrendingUp, Briefcase, Download, Edit } from 'lucide-react'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { RESUME_API_END_POINT, APPLICATION_API_END_POINT } from '@/utils/constant'
import ResumeUploader from './ResumeUploader'
import RecommendedJobs from './RecommendedJobs'

const StudentDashboard = () => {
  const { user } = useSelector(store => store.auth)
  const [stats, setStats] = useState({
    appliedJobs: 0,
    profileScore: 0,
    resumeAnalysis: null
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      fetchDashboardData()
    }
  }, [user])

  const fetchDashboardData = async () => {
    setLoading(true)
    try {
      const [resumeRes, appRes] = await Promise.all([
        axios.get(`${RESUME_API_END_POINT}/analysis`, { withCredentials: true }).catch(() => ({})),
        axios.get(`${APPLICATION_API_END_POINT}/get`, { withCredentials: true }).catch(() => ({}))
      ])

      setStats({
        appliedJobs: appRes.data?.application?.length || 0,
        resumeAnalysis: resumeRes.data?.analysis || null,
        profileScore: calculateProfileScore()
      })
    } catch (error) {
      console.log('Error fetching dashboard data')
    } finally {
      setLoading(false)
    }
  }

  const calculateProfileScore = () => {
    let score = 0
    if (user?.fullname) score += 15
    if (user?.email) score += 15
    if (user?.phoneNumber) score += 10
    if (user?.profile?.bio) score += 15
    if (user?.profile?.skills?.length > 0) score += 20
    if (user?.profile?.resume) score += 25
    return Math.min(score, 100)
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-blue-50 py-10'>
      <div className='max-w-7xl mx-auto px-4'>
        {/* Welcome Section */}
        <div className='mb-8'>
          <h1 className='text-4xl font-bold text-gray-900 mb-2'>
            Welcome back, <span className='bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent'>{user?.fullname?.split(' ')[0]}</span>!
          </h1>
          <p className='text-gray-600'>Track your application progress and AI-powered job matches.</p>
        </div>

        {/* Stats Grid */}
        <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mb-8'>
          {/* Profile Score Card */}
          <div className='bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm font-medium'>Profile Strength</p>
                <p className='text-3xl font-bold text-gray-900 mt-1'>{stats.profileScore}%</p>
              </div>
              <div className='h-12 w-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center'>
                <Zap className='h-6 w-6 text-purple-600' />
              </div>
            </div>
            <div className='mt-4 w-full bg-gray-200 rounded-full h-2'>
              <div
                className='bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all'
                style={{ width: `${stats.profileScore}%` }}
              />
            </div>
          </div>

          {/* Applications Card */}
          <div className='bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm font-medium'>Applications</p>
                <p className='text-3xl font-bold text-gray-900 mt-1'>{stats.appliedJobs}</p>
              </div>
              <div className='h-12 w-12 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg flex items-center justify-center'>
                <Briefcase className='h-6 w-6 text-blue-600' />
              </div>
            </div>
            <p className='text-xs text-gray-500 mt-4'>Total applications submitted</p>
          </div>

          {/* ATS Score Card */}
          {stats.resumeAnalysis && (
            <div className='bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-gray-600 text-sm font-medium'>Resume ATS</p>
                  <p className='text-3xl font-bold text-gray-900 mt-1'>{stats.resumeAnalysis.atsScore}</p>
                </div>
                <div className='h-12 w-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center'>
                  <FileText className='h-6 w-6 text-green-600' />
                </div>
              </div>
              <p className='text-xs text-gray-500 mt-4'>Out of 100</p>
            </div>
          )}

          {/* Match Score Card */}
          <div className='bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm font-medium'>AI Matches</p>
                <p className='text-3xl font-bold text-gray-900 mt-1'>10+</p>
              </div>
              <div className='h-12 w-12 bg-gradient-to-br from-orange-100 to-red-100 rounded-lg flex items-center justify-center'>
                <TrendingUp className='h-6 w-6 text-orange-600' />
              </div>
            </div>
            <p className='text-xs text-gray-500 mt-4'>Personalized recommendations</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Left Column - Resume & Profile */}
          <div className='lg:col-span-2 space-y-6'>
            {/* Resume Uploader */}
            <ResumeUploader />

            {/* Recommended Jobs */}
            <div className='bg-white rounded-lg border border-gray-200 p-6 shadow-sm'>
              <RecommendedJobs />
            </div>
          </div>

          {/* Right Column - Quick Actions & Profile */}
          <div className='space-y-6'>
            {/* Quick Actions */}
            <div className='bg-white rounded-lg border border-gray-200 p-6 shadow-sm'>
              <h3 className='text-lg font-semibold mb-4 text-gray-900'>Quick Actions</h3>
              <div className='space-y-2'>
                <Button className='w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 justify-start gap-2'>
                  <Edit className='h-4 w-4' />
                  Edit Profile
                </Button>
                <Button variant='outline' className='w-full justify-start gap-2'>
                  <Download className='h-4 w-4' />
                  Download Resume
                </Button>
                <Button variant='outline' className='w-full justify-start gap-2'>
                  <FileText className='h-4 w-4' />
                  View Applications
                </Button>
              </div>
            </div>

            {/* Profile Card */}
            {user && (
              <div className='bg-white rounded-lg border border-gray-200 p-6 shadow-sm'>
                <h3 className='text-lg font-semibold mb-4 text-gray-900'>Profile Summary</h3>
                <div className='space-y-2 text-sm'>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Email</span>
                    <span className='text-gray-900 font-medium truncate'>{user.email}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Role</span>
                    <span className='text-gray-900 font-medium'>{user.role}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Skills</span>
                    <span className='text-gray-900 font-medium'>{user.profile?.skills?.length || 0}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Resume</span>
                    <span className={`${user.profile?.resume ? 'text-green-600' : 'text-orange-600'} font-medium`}>
                      {user.profile?.resume ? '✓ Uploaded' : '✗ Missing'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Tips */}
            <div className='bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border border-purple-200 p-4'>
              <h4 className='font-semibold text-purple-900 text-sm mb-2'>💡 Tip</h4>
              <p className='text-xs text-purple-800'>
                Complete your profile and upload a well-structured resume to get better AI recommendations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard
