
import React from 'react'
import Card from './Card'

function Allcard() {

 const jobOpenings = [
  {
    brandlogo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/960px-Google_Favicon_2025.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20251015042304",
    company: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Mumbai, India",
  },
  {
    brandlogo: "https://static.vecteezy.com/system/resources/previews/027/127/592/non_2x/microsoft-logo-microsoft-icon-transparent-free-png.png",
    company: "Microsoft",
    datePosted: "10 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hour",
    location: "Bangalore, India",
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    company: "Amazon",
    datePosted: "2 weeks ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hour",
    location: "Hyderabad, India",
  },
  {
    brandlogo: "https://blog.logomyway.com/wp-content/uploads/2021/11/meta-logo.png",
    company: "Meta",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hour",
    location: "Pune, India",
  },
  {
    brandlogo: "https://i.pinimg.com/736x/60/6b/c0/606bc0717982547e555a514b479365a0.jpg",
    company: "Apple",
    datePosted: "1 week ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hour",
    location: "Bangalore, India",
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRVd8bBYEN5GgXcewMpw6R34-59NstrLHho_JrYUhY1EZF3uralPlxwn0&s=10",
    company: "Netflix",
    datePosted: "4 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hour",
    location: "Mumbai, India",
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzFdSOxVWoqbum0CGKenPrk_t_PFKhWeHdZ_0c0EUcKA&s=10",
    company: "NVIDIA",
    datePosted: "6 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hour",
    location: "Hyderabad, India",
  },
  {
    brandlogo: "https://cdn.freebiesupply.com/logos/large/2x/img-1-logo-png-transparent.png",
    company: "IBM",
    datePosted: "2 weeks ago",
    post: "Node.js Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$35/hour",
    location: "Delhi, India",
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNrny_nvp6LARwRDfsB4pTpmSM0hFEVGIvndRbMuBlutvyyocCiH9TZg&s=10",
    company: "Adobe",
    datePosted: "8 days ago",
    post: "MERN Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$48/hour",
    location: "Noida, India",
  },
  {
    brandlogo: "https://i.pinimg.com/736x/78/d0/43/78d0432e1dbb622cb0718adf12a5b895.jpg",
    company: "Oracle",
    datePosted: "10 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hour",
    location: "Chennai, India",
  },
];


  return (
    <div className=' w-full min-h-screen bg-gray-300'>

  <div className='flex gap-5 p-5 flex-wrap justify-center'>
       {jobOpenings.map((ele, idx)=>{
        return <div key={idx}> 
<Card company={ele.company} datePosted={ele.datePosted} post={ele.post} tag1={ele.tag1} tag2={ele.tag2} pay={ele.pay} location={ele.location} brandlogo={ele.brandlogo}/>
        </div>
       })}
    </div>


    </div>
  
  )
}

export default Allcard
