import React, { useEffect, useState } from 'react'
import { comments_data } from '../../assets/assets'
import CommentTableItem from '../../components/admin/CommentTableItem'
import toast from 'react-hot-toast'
import { useAppContaxt } from '../../contaxt/appContaxt'

const Comments = () => {

    const [comments, setComments] = useState([])
    const [filt, setFilt] = useState('Not Approved')

  const {axios} = useAppContaxt();

  const featchComments = async () => {
    try {
      const {data} = await axios.get('/api/admin/comments')
      data.success ? setComments(data.comments) : toast.error(data.message)
      console.log(data);
      
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    featchComments();
  },[])

  return (
    <div className='flex-1 pt-5 px-5 sm:pt-12 sm:pl-16  bg-blue-50/50'>
      <div className='flex justify-between items-center max-w-3xl'>
        <h1>Comments</h1>
        <div className='flex gap-4'>
          <button onClick={()=> setFilt("Approved")} className={`shadow-custom-sm border rounded-full px-4 py-1 cursor-pointer text-xs ${filt === "Approved" ? "text-primary" : "text-gray-700"}`}>Approved</button>
          <button onClick={()=> setFilt("Not Approved")} className={`shadow-custom-sm border rounded-full px-4 py-1 cursor-pointer text-xs ${filt === "Not Approved" ? "text-primary" : "text-gray-700"}`}>Not Approved</button>
        </div>
      </div>
      <div className='relative mt-4 max-w-3xl h-4/5 overflow-x-auto rounded-lg shadow scrollbar-hide bg-white'>
        <table className='w-full text-sm text-gray-500'>
          <thead className='text-sm text-gray-700 text-left uppercase'>
            <tr>
              <th scope='col' className='px-6 py-3'>BLOG TITLE & COMMENT</th>
              <th scope='col' className='px-6 py-3 max-sm:hidden'>Date</th>
              <th scope='col' className='px-6 py-3'>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {comments.filter((comment)=>{
              if (filt === "Approved") return comment.isApproved === true;
              return comment.isApproved === false
            }).map((comment, index)=> <CommentTableItem key={comment._id} comment={comment} index={index + 1} featchComments={featchComments}/>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Comments