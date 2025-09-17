import JobListing from "../components/JobListing";
import { useEffect, useState } from "react";

const Home = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(()=>{
    fetch("http://localhost:4000/api/jobs")
      .then((res)=>res.json())
      .then((data)=>setJobs(data))
      .catch((err)=>{
        setJobs([]);
        console.error("Failed to fetch jobs:",err)
      });
  },[]);

  return (
    <div className="home">
      <div className="job-list">
        {jobs.length === 0 && <p>No jobs found</p>}
        {jobs.length !== 0 &&
          jobs.map((job) => <JobListing key={job._id} {...job} />)}
      </div>
    </div>
  );
};

export default Home;
