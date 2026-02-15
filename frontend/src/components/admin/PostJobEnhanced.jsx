import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useSelector } from 'react-redux'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import axios from 'axios'
import { JOB_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import { Loader2, Plus, X } from 'lucide-react'

const PostJobEnhanced = () => {
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: [],
    salary: "",
    location: "",
    jobType: "Full-time",
    experience: 0,
    position: 1,
    companyId: ""
  });

  const [skillInput, setSkillInput] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { companies } = useSelector(store => store.company);

  const handleAddSkill = () => {
    if (skillInput.trim() && !input.requirements.includes(skillInput.trim())) {
      setInput({
        ...input,
        requirements: [...input.requirements, skillInput.trim()]
      });
      setSkillInput("");
    }
  };

  const handleRemoveSkill = (skill) => {
    setInput({
      ...input,
      requirements: input.requirements.filter(s => s !== skill)
    });
  };

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: name === 'experience' || name === 'position' ? parseInt(value) : value });
  };

  const selectChangeHandler = (value) => {
    const selectedCompany = companies.find((company) => company.name.toLowerCase() === value);
    setInput({ ...input, companyId: selectedCompany.id });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    
    if (!input.title || !input.description || input.requirements.length === 0 || !input.salary || !input.location || !input.companyId) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${JOB_API_END_POINT}/post`, input, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
      });
      
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/jobs");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Error posting job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className='flex items-center justify-center min-h-screen bg-gray-50 py-12'>
        <form onSubmit={submitHandler} className='p-8 max-w-2xl w-full border border-gray-200 bg-white shadow-lg rounded-lg'>
          <h1 className='text-3xl font-bold mb-6 text-gray-900'>Post a New Job</h1>

          <div className='space-y-5'>
            {/* Job Title */}
            <div>
              <Label className='text-gray-700 font-semibold'>Job Title *</Label>
              <Input
                type="text"
                name="title"
                placeholder="e.g., Senior React Developer"
                value={input.title}
                onChange={changeEventHandler}
                className="mt-2 border-gray-300"
              />
            </div>

            {/* Company */}
            <div>
              <Label className='text-gray-700 font-semibold'>Company *</Label>
              <Select onValueChange={selectChangeHandler}>
                <SelectTrigger className="mt-2 border-gray-300">
                  <SelectValue placeholder="Select your company" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {companies?.map((company) => (
                      <SelectItem key={company.id} value={company.name.toLowerCase()}>
                        {company.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Description */}
            <div>
              <Label className='text-gray-700 font-semibold'>Description *</Label>
              <textarea
                name="description"
                placeholder="Describe the job role and responsibilities..."
                value={input.description}
                onChange={changeEventHandler}
                rows="4"
                className="mt-2 w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Skills/Requirements */}
            <div>
              <Label className='text-gray-700 font-semibold'>Required Skills *</Label>
              <div className='flex gap-2 mt-2 mb-3'>
                <Input
                  type="text"
                  placeholder="Add a skill (e.g., React, Node.js)"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                  className="border-gray-300"
                />
                <Button
                  type="button"
                  onClick={handleAddSkill}
                  variant="outline"
                  className="flex items-center gap-1"
                >
                  <Plus className='h-4 w-4' />
                  Add
                </Button>
              </div>
              <div className='flex flex-wrap gap-2'>
                {input.requirements.map((skill, idx) => (
                  <div key={idx} className='bg-purple-100 text-purple-700 px-3 py-1 rounded-full flex items-center gap-2 text-sm'>
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className='hover:bg-purple-200 rounded-full p-0.5'
                    >
                      <X className='h-3 w-3' />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Grid Layout for smaller inputs */}
            <div className='grid grid-cols-2 gap-4'>
              {/* Salary */}
              <div>
                <Label className='text-gray-700 font-semibold'>Salary (₹) *</Label>
                <Input
                  type="number"
                  name="salary"
                  placeholder="e.g., 50000"
                  value={input.salary}
                  onChange={changeEventHandler}
                  className="mt-2 border-gray-300"
                />
              </div>

              {/* Location */}
              <div>
                <Label className='text-gray-700 font-semibold'>Location *</Label>
                <Input
                  type="text"
                  name="location"
                  placeholder="e.g., Bangalore, Mumbai"
                  value={input.location}
                  onChange={changeEventHandler}
                  className="mt-2 border-gray-300"
                />
              </div>

              {/* Job Type */}
              <div>
                <Label className='text-gray-700 font-semibold'>Job Type *</Label>
                <Select value={input.jobType} onValueChange={(value) => setInput({ ...input, jobType: value })}>
                  <SelectTrigger className="mt-2 border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="Full-time">Full-time</SelectItem>
                      <SelectItem value="Part-time">Part-time</SelectItem>
                      <SelectItem value="Internship">Internship</SelectItem>
                      <SelectItem value="Remote">Remote</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              {/* Experience Level */}
              <div>
                <Label className='text-gray-700 font-semibold'>Experience Level (years)</Label>
                <Input
                  type="number"
                  name="experience"
                  min="0"
                  value={input.experience}
                  onChange={changeEventHandler}
                  className="mt-2 border-gray-300"
                />
              </div>

              {/* Number of Positions */}
              <div>
                <Label className='text-gray-700 font-semibold'>Openings</Label>
                <Input
                  type="number"
                  name="position"
                  min="1"
                  value={input.position}
                  onChange={changeEventHandler}
                  className="mt-2 border-gray-300"
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold h-11"
            >
              {loading ? (
                <>
                  <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                  Publishing...
                </>
              ) : (
                'Publish Job'
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJobEnhanced;
