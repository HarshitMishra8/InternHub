import React, { useEffect, useState } from 'react'
import { Button } from './ui/button'
import { Sparkles, TrendingUp, MapPin, Briefcase } from 'lucide-react'
import axios from 'axios'
import { RESUME_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useSelector } from 'react-redux'

const RecommendedJobs = () => {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(false)
  const { user } = useSelector(store => store.auth)

  useEffect(() => {
    if (user) {
      fetchRecommendations()
    }
  }, [user])

  const fetchRecommendations = async () => {
    setLoading(true)
    try {
      const res = await axios.get(`${RESUME_API_END_POINT.replace('/resume', '')}/recommendations`, {
        withCredentials: true
      })
      if (res.data.success) {
        setRecommendations(res.data.recommendations || [])
      }
    } catch (error) {
      console.log('Error fetching recommendations')
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className='text-center py-12'>
        <p className='text-gray-600'>Please login to see AI-powered job recommendations</p>
      </div>
    )
  }

  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between mb-6'>
        <h2 className='text-2xl font-bold flex items-center gap-2'>
          <Sparkles className='h-6 w-6 text-purple-600' />
          AI-Powered Recommendations
        </h2>
        <Button
          onClick={fetchRecommendations}
          variant='outline'
          disabled={loading}
          size='sm'
        >
          {loading ? 'Refreshing...' : 'Refresh'}
        </Button>
      </div>

      {loading ? (
        <div className='text-center py-8 text-gray-500'>Loading recommendations...</div>
      ) : recommendations.length === 0 ? (
        <div className='text-center py-8 text-gray-500'>
          <p>No recommendations yet. Complete your profile and upload a resume to get personalized suggestions.</p>
        </div>
      ) : (
        <div className='grid gap-4'>
          {recommendations.map((job) => (
            <div
              key={job.id}
              className='border border-gray-200 rounded-lg p-4 hover:shadow-lg transition bg-white'
            >
              <div className='flex justify-between items-start mb-2'>
                <div>
                  <h3 className='text-lg font-semibold'>{job.title}</h3>
                  <p className='text-sm text-gray-600'>{job.company?.name || 'Company'}</p>
                </div>
                <div className='text-right'>
                  <div className='text-2xl font-bold text-purple-600'>{job.recommendationScore}%</div>
                  <p className='text-xs text-gray-500'>Match</p>
                </div>
              </div>

              <div className='flex flex-wrap gap-3 mb-3'>
                {job.location && (
                  <div className='flex items-center gap-1 text-sm text-gray-600'>
                    <MapPin className='h-4 w-4' />
                    {job.location}
                  </div>
                )}
                {job.jobType && (
                  <div className='flex items-center gap-1 text-sm text-gray-600'>
                    <Briefcase className='h-4 w-4' />
                    {job.jobType}
                  </div>
                )}
                <div className='flex items-center gap-1 text-sm text-gray-600'>
                  <TrendingUp className='h-4 w-4' />
                  ₹{job.salary?.toLocaleString()}
                </div>
              </div>

              <p className='text-sm text-gray-600 mb-3 line-clamp-2'>{job.description}</p>

              <div className='flex gap-2'>
                <Button size='sm' className='bg-gradient-to-r from-purple-600 to-blue-600 text-white'>
                  View Details
                </Button>
                <Button size='sm' variant='outline'>
                  Save for Later
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default RecommendedJobs
