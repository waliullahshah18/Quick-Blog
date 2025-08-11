import React, { useEffect, useState } from 'react'
import { blog_data } from '../../assets/assets'
import BlogTableItem from '../../components/admin/BlogTableItem'
import { useAppContaxt } from '../../contaxt/appContaxt'
import toast from 'react-hot-toast'

const ListBlog = () => {

  const {axios} = useAppContaxt()

  const [blogs, setBlogs] = useState([])

  const featchBlogs = async () => {
    try {
      const { data } = await axios.get('/api/admin/blogs')
      if (data.success) {
        setBlogs(data.blogs)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    featchBlogs()
    // console.log(`this is blogs: ${blogs}`);
    
  },[])
  return (
    <div className='flex-1 pt-5 px-5 sm:pt-12 sm:pl-16  bg-blue-50/50'>
      <h1>All Blogs</h1>
      <div className='mt-5 max-w-4xl h-4/5 overflow-x-auto rounded-lg shadow scrollbar-hide bg-white'>
              <table className='w-full text-sm text-gray-500'>
                <thead className='text-sm text-gray-600 text-left uppercase'>
                  <tr>
                    <th scope='col' className='px-2 py-4 xl:px-6'> # </th>
                    <th scope='col' className='px-2 py-4'>BLOG TITLE</th>
                    <th scope='col' className='px-2 py-4 max-sm:hidden'>DATE</th>
                    <th scope='col' className='px-2 py-4 max-sm:hidden'>STATUS</th>
                    <th scope='col' className='px-2 py-4'>ACTIONS</th>
                  </tr> 
                </thead>
                <tbody>
                  {blogs.map((blog, index)=>{
                    return <BlogTableItem key={blog._id} blog={blog} featchBlogs={featchBlogs} index={index +1}/>
                  })}
                </tbody>
              </table>
            </div>
    </div>
  )
}

export default ListBlog