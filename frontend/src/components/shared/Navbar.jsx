import React from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarImage } from '../ui/avatar'
import { LogOut, User2, Zap } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const Navbar = () => {
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    }
    return (
        <div className='bg-white border-b border-gray-200 sticky top-0 z-50'>
            <div className='flex items-center justify-between mx-auto max-w-7xl h-16 px-4'>
                <Link to="/" className='flex items-center gap-2 hover:scale-105 transition duration-200'>
                    <Zap className='h-7 w-7 text-purple-600 animate-pulse' />
                    <h1 className='text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent'>InternHub</h1>
                </Link>
                <div className='flex items-center gap-12'>
                    <ul className='flex font-medium items-center gap-8'>
                        {
                            user && user.role === 'recruiter' ? (
                                <>
                                    <li><Link to="/admin/companies" className='text-gray-700 hover:text-purple-600 transition duration-200 border-b-2 border-transparent hover:border-purple-600 pb-1'>Companies</Link></li>
                                    <li><Link to="/admin/jobs" className='text-gray-700 hover:text-purple-600 transition duration-200 border-b-2 border-transparent hover:border-purple-600 pb-1'>Jobs</Link></li>
                                </>
                            ) : (
                                <>
                                    <li><Link to="/" className='text-gray-700 hover:text-purple-600 transition duration-200 border-b-2 border-transparent hover:border-purple-600 pb-1'>Home</Link></li>
                                    <li><Link to="/jobs" className='text-gray-700 hover:text-purple-600 transition duration-200 border-b-2 border-transparent hover:border-purple-600 pb-1'>Jobs</Link></li>
                                    <li><Link to="/browse" className='text-gray-700 hover:text-purple-600 transition duration-200 border-b-2 border-transparent hover:border-purple-600 pb-1'>Browse</Link></li>
                                </>
                            )
                        }
                    </ul>
                    {
                        !user ? (
                            <div className='flex items-center gap-2'>
                                <Link to="/login"><Button variant="outline" className='border-purple-200'>Login</Button></Link>
                                <Link to="/signup"><Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">Signup</Button></Link>
                            </div>
                        ) : (
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Avatar className="cursor-pointer">
                                        <AvatarImage src={user?.profile?.profilePhoto} alt="@user" />
                                    </Avatar>
                                </PopoverTrigger>
                                <PopoverContent className="w-80">
                                    <div>
                                        <div className='flex gap-3 items-start'>
                                            <Avatar className="cursor-pointer">
                                                <AvatarImage src={user?.profile?.profilePhoto} alt="@user" />
                                            </Avatar>
                                            <div>
                                                <h4 className='font-semibold'>{user?.fullname}</h4>
                                                <p className='text-sm text-gray-500'>{user?.email}</p>
                                                <p className='text-xs text-purple-600 font-medium mt-1'>{user?.role === 'student' ? 'Student' : 'Recruiter'}</p>
                                            </div>
                                        </div>
                                        <div className='flex flex-col my-3 text-gray-600 gap-2'>
                                            {
                                                user && user.role === 'student' && (
                                                    <Button variant="ghost" className='justify-start gap-2 hover:bg-purple-50'>
                                                        <User2 className='h-4 w-4' />
                                                        <Link to="/profile">View Profile</Link>
                                                    </Button>
                                                )
                                            }
                                            <Button onClick={logoutHandler} variant="ghost" className='justify-start gap-2 hover:bg-red-50 text-red-600'>
                                                <LogOut className='h-4 w-4' />
                                                Logout
                                            </Button>
                                        </div>
                                    </div>
                                </PopoverContent>
                            </Popover>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default Navbar