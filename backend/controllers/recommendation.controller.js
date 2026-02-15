import { Job } from "../models/job.model.js";
import { User } from "../models/user.model.js";

const calculateRecommendationScore = (job, userSkills = [], userProfile = {}) => {
  let score = 0;

  // Skill matching (40%)
  if (userSkills.length > 0 && job.requirements) {
    const matchedSkills = job.requirements.filter(req =>
      userSkills.some(skill => req.toLowerCase().includes(skill.toLowerCase()))
    );
    score += (matchedSkills.length / Math.max(job.requirements.length, 1)) * 40;
  }

  // Experience level (30%)
  if (userProfile.experienceYears !== undefined && job.experienceLevel) {
    if (Math.abs(userProfile.experienceYears - job.experienceLevel) <= 1) {
      score += 30;
    } else if (Math.abs(userProfile.experienceYears - job.experienceLevel) <= 2) {
      score += 20;
    } else {
      score += 5;
    }
  } else {
    score += 15; // Default for no experience data
  }

  // Location preference (15%)
  if (userProfile.preferredLocation && job.location) {
    if (userProfile.preferredLocation.toLowerCase() === job.location.toLowerCase()) {
      score += 15;
    }
  }

  // Job type preference (15%)
  if (userProfile.preferredJobType && job.jobType) {
    if (userProfile.preferredJobType.toLowerCase() === job.jobType.toLowerCase()) {
      score += 15;
    }
  }

  return Math.round(Math.min(score, 100));
};

export const getRecommendedJobs = async (req, res) => {
  try {
    const userId = req.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false
      });
    }

    // Get all jobs
    const allJobs = await Job.find({});

    if (!allJobs || allJobs.length === 0) {
      return res.status(200).json({
        message: "No jobs available",
        success: true,
        recommendations: []
      });
    }

    // Score and rank jobs
    const jobsWithScores = allJobs.map(job => ({
      ...job,
      recommendationScore: calculateRecommendationScore(
        job,
        user.profile?.skills || [],
        user.profile || {}
      )
    }));

    // Sort by score and return top 10
    const recommendations = jobsWithScores
      .sort((a, b) => b.recommendationScore - a.recommendationScore)
      .slice(0, 10);

    return res.status(200).json({
      message: "Recommendations fetched successfully",
      success: true,
      recommendations
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error fetching recommendations",
      success: false
    });
  }
};

export const getJobMatch = async (req, res) => {
  try {
    const jobId = req.params.id;
    const userId = req.id;

    const job = await Job.findById(jobId);
    const user = await User.findById(userId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
        success: false
      });
    }

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false
      });
    }

    const score = calculateRecommendationScore(
      job,
      user.profile?.skills || [],
      user.profile || {}
    );

    // Detailed matching breakdown
    const skillMatch = user.profile?.skills
      ? job.requirements.filter(req =>
          user.profile.skills.some(skill => req.toLowerCase().includes(skill.toLowerCase()))
        )
      : [];

    return res.status(200).json({
      success: true,
      matchScore: score,
      matchDetails: {
        skillsMatched: skillMatch,
        skillsRequired: job.requirements,
        matchPercentage: Math.round((skillMatch.length / Math.max(job.requirements.length, 1)) * 100),
        experienceMatch: user.profile?.experienceYears ? 'Suitable' : 'Not specified',
        locationMatch: user.profile?.preferredLocation ? 'Check' : 'Not specified'
      }
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error calculating match",
      success: false
    });
  }
};
