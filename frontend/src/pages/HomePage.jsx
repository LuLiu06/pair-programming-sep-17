import JobListing from "../components/JobListing";
import { useEffect, useState } from "react";

const Home = () => {
  // 定义状态变量
  const [jobs, setJobs] = useState([]); // 存放职位列表
  const [loading, setLoading] = useState(true); // 加载状态
  const [error, setError] = useState(null); // 错误信息

  // useEffect 用于组件挂载时获取数据
  useEffect(() => {
    // 定义一个异步函数来获取职位数据
    const fetchJobs = async () => {
      try {
        setLoading(true); // 开始加载
        const response = await fetch("/api/jobs"); // 向后端请求职位数据

        // 如果响应不成功，抛出错误
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        // 解析返回的 JSON 数据
        const data = await response.json();
        setJobs(data); // 更新职位列表
        setError(null); // 清空错误信息
      } catch (err) {
        // 捕获错误并更新错误信息
        setError(err.message);
        console.error("Failed to fetch jobs:", err);
      } finally {
        // 请求完成后，无论成功或失败都要取消加载状态
        setLoading(false);
      }
    };

    // 调用获取数据函数
    fetchJobs();
  }, []); // 依赖数组为空 → 只在组件初次渲染时执行一次

  return (
    <div className="home">
      <div className="job-list">
        {/* 如果没有职位，显示提示 */}
        {jobs.length === 0 && <p>No jobs found</p>}
        
        {/* 如果有职位，就遍历渲染 JobListing 组件 */}
        {jobs.length !== 0 &&
          jobs.map((job) => (
            <JobListing key={job.id} {...job} /> // 展开 job 对象作为 props
          ))}
      </div>
    </div>
  );
};

export default Home;
