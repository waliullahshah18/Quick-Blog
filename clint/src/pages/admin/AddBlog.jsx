import React, { useEffect, useRef, useState } from 'react'
import { assets, blogCategories } from '../../assets/assets'
import Quill from 'quill'
import { useAppContaxt } from '../../contaxt/appContaxt'
import toast from 'react-hot-toast'
import {parse} from 'marked'


const AddBlog = () => {

  const { axios } = useAppContaxt();
  const [isAdding, setIsAdding] = useState(false)
  const [loading, setLoading] = useState(false)

  const editRef = useRef(null);
  const quilRef = useRef(null);

  const [image, setImage] = useState(false)
  const [title, settitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [isPublished, setIsPublished] = useState(false)
  const [category, setCategory] = useState('Startup')

  const genarateContant = async () => {
    if (!title) return toast.error('Please enter a title')
    try {
      setLoading(true)
      const {data} = await axios.post('/api/blog/genarate', {prompt: title})
      if (data.success) {
        quilRef.current.root.innerHTML = parse(data.content)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }finally{
      setLoading(false)
    }
  }

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      setIsAdding(true)

      const blog = {
        title, subtitle,
        description: quilRef.current.root.innerHTML,
        category, isPublished
      }

      const formData = new FormData();
      formData.append('blog', JSON.stringify(blog))
      formData.append('image', image)

      const { data } = await axios.post('/api/blog/add', formData)
      console.log(data);
      

      if (data.success) {
        toast.success(data.message);
        setImage(false)
        settitle('')
        quilRef.current.root.innerHTML = ''
        setCategory('Startup')

      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsAdding(false)
    }
  }

  const toolbarOptions = [
    ['bold', 'italic', 'underline', 'strike'],        // toggled buttons
    ['blockquote'],
    ['link', 'image', 'video'],
    [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'list': 'check' }],
    [{ 'indent': '-1' }, { 'indent': '+1' }],          // outdent/indent
    [{ 'direction': 'rtl' }],                         // text direction
    [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
    [{ 'color': [] }, { 'background': [] }],          // dropdown with defaults from theme
    [{ 'font': [] }],
    [{ 'align': [] }],
    ['clean']                                         // remove formatting button
  ];

  useEffect(() => {
    if (!quilRef.current && editRef.current) {
      quilRef.current = new Quill(editRef.current, {
        modules: {
          toolbar: toolbarOptions
        },
        theme: 'snow'
      })
    }
  }, [])

  return (
    <form onSubmit={onSubmitHandler} className='flex-1 bg-blue-50/50 text-gray-600 h-full overflow-scroll'>
      <div className='bg-white w-full max-w-3xl p-4 md:p-10 sm:m-10 shadow rounded'>

        <p>Upload thumbnail</p>
        <label htmlFor="image">
          <img src={!image ? assets.upload_area : URL.createObjectURL(image)} alt="" className='mt-2 h-16 rounded cursor-pointer' />
          <input onChange={(e) => setImage(e.target.files[0])} type="file" id='image' required hidden />
        </label>

        <p className='mt-4'>Blog title</p>
        <input type="text" placeholder='Type here' required className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded' onChange={e => settitle(e.target.value)} value={title} />

        <p className='mt-4'>Sub title</p>
        <input type="text" placeholder='Type here' required className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded' onChange={e => setSubtitle(e.target.value)} value={subtitle} />

        <p className='mt-4'>Blog description</p>
        <div className='max-w-lg h-96 pb-36 sm:pb-10 pt-2 relative'>
          <div ref={editRef} ></div>
          <button className='absolute bottom-[-20px] right-2 ml-2 text-xs text-white bg-black/70 px-4 py-1.5 rounded hover:underline cursor-pointer' disabled={loading} onClick={genarateContant} type="buttton">{loading ? 'Loading...' : 'Generate with AI'}</button>
        </div>

        <p className='mt-12'>Blog category</p>
        <select onChange={e => setCategory(e.target.value)} name="category" className='mt-4 px-3 py-2 border text-gray-500 border-gray-300 outline-none rounded'>
          <option value="">Select category</option>
          {blogCategories.map((item, index) => (
            <option key={index} value={item}>{item}</option>
          ))}
        </select>

        <div className='mt-6 flex gap-2'>
          <p>Publish Now</p>
          <input type="checkbox" onChange={e => setIsPublished(e.target.checked)} checked={isPublished} className='scale-125 cursor-pointer' />
        </div>

        <button disabled={isAdding} type="submit" className='mt-8 w-40 h-10 bg-primary text-white text-sm rounded cursor-pointer'>{isAdding ? 'Adding...' : 'Add Blog'}</button>

      </div>
    </form>
  )
}

export default AddBlog