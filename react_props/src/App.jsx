import React from 'react'
import Allcard from './component/Allcard';

function App() {

  const jobOpenings = [
  {
    brandlogo: "https://logo.clearbit.com/google.com",
    company: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Mumbai, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/microsoft.com",
    company: "Microsoft",
    datePosted: "10 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hour",
    location: "Bangalore, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/amazon.com",
    company: "Amazon",
    datePosted: "2 weeks ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hour",
    location: "Hyderabad, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/meta.com",
    company: "Meta",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hour",
    location: "Pune, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/apple.com",
    company: "Apple",
    datePosted: "1 week ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hour",
    location: "Bangalore, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/netflix.com",
    company: "Netflix",
    datePosted: "4 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hour",
    location: "Mumbai, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/nvidia.com",
    company: "NVIDIA",
    datePosted: "6 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hour",
    location: "Hyderabad, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/ibm.com",
    company: "IBM",
    datePosted: "2 weeks ago",
    post: "Node.js Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$35/hour",
    location: "Delhi, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/adobe.com",
    company: "Adobe",
    datePosted: "8 days ago",
    post: "MERN Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$48/hour",
    location: "Noida, India",
  },
  {
    brandlogo: "https://logo.clearbit.com/oracle.com",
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
<>
<Allcard />
</>
  )
}

export default App
