import React from 'react'
import { assets } from '../../assets/assets';
import { useAppContaxt } from '../../contaxt/appContaxt';
import toast from 'react-hot-toast';

const BlogTableItem = ({blog, featchBlogs, index}) => {

  const {title, createdAt} = blog;
  const blogDate = new Date(createdAt)

  const {axios} = useAppContaxt();

  const deleteBlog = async () => {
    const confirm = window.confirm("Are you sure you want to delete this blog?")
    if (!confirm) return;
    try {
      const {data} = await axios.post('/api/blog/delete', {id: blog._id})
      if (data.success) {
        toast.success(data.message)
        featchBlogs()
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const toggleBlog = async () => {
    try {
      const {data} = await axios.post('/api/blog/toggle-publish', {id: blog._id})
      if (data.success) {
        toast.success(data.message)
        featchBlogs()
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <tr className='border-y border-gray-300'>
        <th className='px-2 py-4'>{index}</th>
        <td className='px-2 py-4'>{title}</td>
        <td className='px-2 py-4 max-sm:hidden'>{blogDate.toDateString()}</td>
        <td className='px-2 py-4 max-sm:hidden'><p className={`${blog.isPublished ? "text-green-600" : "text-orange-700"}`}>{blog.isPublished ? "Published" : "Unpublished"}</p></td>
        <td className='px-2 py-4 flex gap-3 tetx-xs'>
            <button onClick={toggleBlog} className='border px-2 py-0.5 mt-1 rounded cursor-pointer'>{blog.isPublished ? "Unpublish" : "Publish"}</button>
            <img onClick={deleteBlog}  src={assets.cross_icon} alt="" className='w-8 hover:scale-110 transition-all cursor-pointer'/>
        </td>
    </tr>
  )
}

export default BlogTableItem