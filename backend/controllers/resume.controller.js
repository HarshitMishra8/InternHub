import { User } from "../models/user.model.js";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

// Dummy AI resume analyzer - replace with real API (e.g., Hugging Face, OpenAI)
const analyzeResumeWithAI = async (fileContent) => {
  // Extract basic skills from text (simple keyword matching)
  const skillKeywords = [
    'javascript', 'python', 'java', 'react', 'node', 'express', 'mongodb', 'sql', 'aws', 'docker',
    'git', 'rest api', 'html', 'css', 'typescript', 'next.js', 'graphql', 'postgresql', 'tensorflow',
    'machine learning', 'data science', 'devops', 'kubernetes', 'ci/cd', 'agile'
  ];

  const text = fileContent.toLowerCase();
  const foundSkills = skillKeywords.filter(skill => text.includes(skill));

  // Calculate simple ATS score (0-100)
  const factors = {
    hasContact: (text.includes('email') || text.includes('phone')) ? 15 : 0,
    hasExperience: text.includes('experience') ? 15 : 0,
    hasEducation: (text.includes('education') || text.includes('degree')) ? 15 : 0,
    hasSkills: foundSkills.length > 0 ? 20 : 0,
    hasProjects: text.includes('project') ? 15 : 0,
    skillDiversity: Math.min(foundSkills.length * 5, 20),
  };

  const atsScore = Math.min(Object.values(factors).reduce((a, b) => a + b, 0), 100);

  return {
    atsScore: Math.round(atsScore),
    extractedSkills: [...new Set(foundSkills)],
    recommendations: generateRecommendations(atsScore, foundSkills),
    analysis: {
      contactInfo: factors.hasContact > 0,
      experience: factors.hasExperience > 0,
      education: factors.hasEducation > 0,
      projectsHighlighted: factors.hasProjects > 0,
    }
  };
};

const generateRecommendations = (score, skills) => {
  const recs = [];
  if (score < 60) recs.push("Add more contact information and format clearly");
  if (score < 70) recs.push("Highlight 3-5 key technical skills");
  if (skills.length < 5) recs.push("Expand technical skills section");
  if (score < 80) recs.push("Add quantifiable achievements in experience");
  return recs;
};

export const uploadResume = async (req, res) => {
  try {
    const userId = req.id;
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        message: "No file uploaded",
        success: false
      });
    }

    // Upload to cloudinary
    const fileUri = getDataUri(file);
    const uploadResponse = await cloudinary.uploader.upload(fileUri.content, {
      resource_type: "auto",
      folder: "resumes",
    });

    // Update user profile with resume
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false
      });
    }

    user.profile.resume = uploadResponse.secure_url;
    user.profile.resumeOriginalName = file.originalname;
    await user.save();

    return res.status(200).json({
      message: "Resume uploaded successfully",
      success: true,
      resume: uploadResponse.secure_url
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error uploading resume",
      success: false
    });
  }
};

export const analyzeResume = async (req, res) => {
  try {
    const userId = req.id;
    const user = await User.findById(userId);

    if (!user || !user.profile.resume) {
      return res.status(400).json({
        message: "No resume found for analysis",
        success: false
      });
    }

    // In production: fetch actual resume content and send to AI service
    // For now: mock analysis with file name
    const mockContent = user.profile.resumeOriginalName || "sample resume";
    const analysis = await analyzeResumeWithAI(mockContent);

    // Save analysis to user profile
    user.profile.resumeAnalysis = analysis;
    await user.save();

    return res.status(200).json({
      message: "Resume analyzed successfully",
      success: true,
      analysis
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error analyzing resume",
      success: false
    });
  }
};

export const getResumeAnalysis = async (req, res) => {
  try {
    const userId = req.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false
      });
    }

    return res.status(200).json({
      success: true,
      analysis: user.profile.resumeAnalysis || null,
      resume: user.profile.resume || null
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error fetching resume analysis",
      success: false
    });
  }
};
