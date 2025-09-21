import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddJobPage = () => {
  // 定义状态变量，用来存储表单中的输入内容
  const [title, setTitle] = useState(""); // 职位名称
  const [type, setType] = useState("Full-Time"); // 职位类型，默认全职
  const [location, setLocation] = useState(""); // 工作地点
  const [description, setDescription] = useState(""); // 职位描述
  const [salary, setSalary] = useState(4500); // 薪资，默认4500
  const [companyName, setCompanyName] = useState(""); // 公司名称
  const [contactEmail, setContactEmail] = useState(""); // 联系邮箱
  const [contactPhone, setContactPhone] = useState(""); // 联系电话
  const [loading, setLoading] = useState(false); // 提交时加载状态
  const [error, setError] = useState(null); // 错误信息

  const navigate = useNavigate(); // 用于表单提交成功后页面跳转

  // 表单提交函数
  const submitForm = async (e) => {
    e.preventDefault(); // 阻止表单默认刷新页面
    setLoading(true); // 开始加载
    setError(null); // 清空之前的错误信息

    try {
      // 组装要提交的职位数据
      const jobData = {
        title,
        type,
        location,
        description,
        salary: Number(salary), // 转换为数字类型
        company: {
          name: companyName,
          contactEmail,
          contactPhone
        },
      };

      // 向后端发送 POST 请求
      const response = await fetch("/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(jobData), // 把对象转换为 JSON 字符串
      });

      // 如果请求失败，抛出错误
      if (!response.ok) {
        throw new Error(`Failed to add job: ${response.status} ${response.statusText}`);
      }

      // 成功后跳转到首页
      navigate("/");
    } catch (err) {
      // 捕获错误并设置错误信息
      setError(err.message);
      console.error("Error adding job:", err);
    } finally {
      // 无论成功与否都要结束加载状态
      setLoading(false);
    }
  };

  return (
    <div className="create">
      <h2>Add a New Job</h2>
      {/* 表单开始 */}
      <form onSubmit={submitForm}>
        {/* 职位名称 */}
        <label htmlFor="title">Job title:</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* 职位类型 */}
        <label htmlFor="type">Job type:</label>
        <select
          id="type"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="" disabled>
            Select job type
          </option>
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Internship">Internship</option>
        </select>

        {/* 职位描述 */}
        <label htmlFor="description">Job Description:</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        {/* 公司名称 */}
        <label htmlFor="companyName">Company Name:</label>
        <input
          id="companyName"
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />

        {/* 联系邮箱 */}
        <label htmlFor="contactEmail">Contact Email:</label>
        <input
          id="contactEmail"
          type="email"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
        />

        {/* 联系电话 */}
        <label htmlFor="contactPhone">Contact Phone:</label>
        <input
          id="contactPhone"
          type="tel"
          value={contactPhone}
          onChange={(e) => setContactPhone(e.target.value)}
        />

        {/* 工作地点 */}
        <label htmlFor="location">Location:</label>
        <input
          id="location"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        {/* 薪资 */}
        <label htmlFor="salary">Salary:</label>
        <input
          id="salary"
          type="text"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />

        {/* 提交按钮 */}
        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Add Job"}
        </button>

        {/* 错误提示 */}
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
      {/* 表单结束 */}
    </div>
  );
};

export default AddJobPage;
