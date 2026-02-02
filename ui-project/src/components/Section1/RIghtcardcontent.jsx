import React from 'react'

const RIghtcardcontent = (props) => {
  return (
    <div className='absolute top-0 left-0 p-8 flex flex-col justify-between h-full w-full'>
            <h2 className='bg-white text-xl font-semibold rounded-full h-10 w-10 flex justify-center items-center'>{props.id+1 }</h2>
            <div>
                <p className='text-lg leading-normal text-white mt-40'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quos aperiam porro dolorem exercitationem voluptatibus nihil.</p>
            </div>
            <div className='flex justify-between'>
                <button className='bg-blue-600 text-white font-medium px-8 py-2 rounded-full'>{props.tag}</button>
                <button className='bg-blue-600 text-white font-medium px-4 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
            </div>
        </div>
  )
}

export default RIghtcardcontent