import { useState, useEffect } from "react";
import axios from "axios";

/*
  Custom Hook: useBlogPosts
  ---------------------------------------------------------------
  ทำอะไร:
    รวมโค้ดที่ใช้ดึงข้อมูล Blog Posts ทั้งหมดจาก Server (GET http://localhost:4000/posts)
    ซึ่งเดิมเขียนซ้ำกันอยู่ทั้งใน HomePage และ ViewPostPage มาไว้ที่เดียว (ตามหลัก DRY)

  ทำยังไง:
    - ใช้ useState เก็บ state 3 ตัว: posts, isError, isLoading
    - ใช้ useEffect (dependency เป็น []) เพื่อเรียก getPosts() ครั้งเดียวตอน component ที่เรียกใช้ hook นี้ mount
    - getPosts ใช้ axios ยิง request แล้วเอา results.data.data ไปเก็บใน posts

  ผลลัพธ์:
    return ออกไปเป็น Object { posts, isLoading, isError }
    component ไหนเรียก useBlogPosts() ก็จะได้ข้อมูลชุดนี้ไปใช้ได้ทันที
    โดยแต่ละ component จะมี state เป็นของตัวเอง (ไม่ได้แชร์ state กัน) และยิง request ของตัวเอง
*/
function useBlogPosts() {
  const [posts, setPosts] = useState([]);
  const [isError, setIsError] = useState(null);
  const [isLoading, setIsLoading] = useState(null);

  const getPosts = async () => {
    try {
      setIsError(false);
      setIsLoading(true);
      const results = await axios("http://localhost:4000/posts");
      setPosts(results.data.data);
      setIsLoading(false);
    } catch (error) {
      setIsError(true);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  return { posts, isLoading, isError };
}

export default useBlogPosts;
