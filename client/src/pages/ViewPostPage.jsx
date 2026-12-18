import { useNavigate } from "react-router-dom";
// import Custom Hook ที่รวมโค้ดดึงข้อมูล Blog Posts ไว้ (ใช้ตัวเดียวกับหน้า Home)
import useBlogPosts from "../hooks/useBlogPosts";

function ViewPostPage() {
  const navigate = useNavigate();

  // เดิม: ประกาศ useState (posts, isError, isLoading) + ฟังก์ชัน getPosts + useEffect ไว้ในไฟล์นี้เอง
  // ใหม่: ย้ายไปไว้ใน Custom Hook useBlogPosts แล้ว destructure ค่าที่ hook return ออกมาใช้แทน
  // ผล: หน้าตาและการทำงานเหมือนเดิมทุกอย่าง แต่โค้ดสั้นลงและไม่ซ้ำกับหน้าอื่น
  const { posts, isLoading, isError } = useBlogPosts();

  return (
    <div>
      <h1>View Post Page</h1>
      <div className="view-post-container">
        <h2>Post Title</h2>
        <p>Content</p>
      </div>

      <hr />
      <div className="show-all-posts-container">
        <h2>All Posts</h2>
        {posts.map((post) => {
          return (
            <div key={post.id} className="post">
              <h1>{post.title}</h1>
              <div className="post-actions">
                <button className="view-button">View post</button>
                {/* เพิ่มปุ่ม Edit post ให้ตรงกับรูปตัวอย่าง (ใช้ className เดียวกับหน้า Home จึงได้สไตล์ปุ่มเดียวกัน) */}
                <button className="edit-button">Edit post</button>
              </div>
            </div>
          );
        })}
        {isError ? <h1>Request failed</h1> : null}
        {isLoading ? <h1>Loading ....</h1> : null}
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewPostPage;
