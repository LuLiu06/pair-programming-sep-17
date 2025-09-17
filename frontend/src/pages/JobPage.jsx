import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

const JobPage = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/jobs/${id}`);
        if (!res.ok) throw new Error("Failed to fetch job");
        const data = await res.json();
        setJob(data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      }
    };
    fetchJob();
  }, [id]);

  // 删除功能
  const deleteJob = async () => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    try {
      const res = await fetch(`http://localhost:4000/api/jobs/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete job");

      // 删除成功后跳转首页
      navigate("/");
    } catch (err) {
      alert(err.message || "Delete failed");
    }
  };

  if (error) {
    return <div style={{ color: "red" }}>{error}</div>;
  }

  if (!job) {
    return <div>Loading...</div>;
  }

  return (
    <div className="job-details">
      <h2>{job.title}</h2>
      <p>Type: {job.type}</p>
      <p>Description: {job.description}</p>
      <p>Company: {job.companyName || job.company?.name}</p>
      <p>Contact Email: {job.contactEmail || job.company?.contactEmail}</p>
      <p>Contact Phone: {job.contactPhone || job.company?.contactPhone}</p>
      <p>Location: {job.location}</p>
      <p>Salary: {job.salary}</p>
      <p>Posted Date: {job.postedDate ? job.postedDate.slice(0,10) : ""}</p>
      <Link to={`/edit-job/${id}`}>
        <button>Edit Job</button>
      </Link>
      <button onClick={deleteJob} style={{ marginLeft: 8, background: "#f33", color: "#fff" }}>
        Delete Job
      </button>
    </div>
  );
};

export default JobPage;
