import React from 'react'

function About() {
  return (
    <div>
      <div className="w-11/12 lg:w-3/4 m-auto my-20 gap-5 grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2">
          <figure className=" h-full">
            <img src="public/image.png" alt="" className=" h-full w-full rounded-2xl" />
          </figure>
          <div>
            <p className='text-4xl font-bold lg:mt-0 my-5'>Our Story</p>
            <p className='text-'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Exercitationem minus modi ipsum placeat molestiae ipsa perspiciatis! Recusandae minus magni tempora officiis porro culpa, quas iste possimus eius odit. Facere nostrum corrupti pariatur eligendi excepturi dolorem minus autem reiciendis sequi architecto a illo hic temporibus voluptatibus, similique enim dignissimos deserunt cupiditate!</p>
          </div>
      </div>
    </div>
  )
}

export default About