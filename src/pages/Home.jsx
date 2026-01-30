import { useEffect, useState } from "react";
import Index from "../components/Index"; 
import Card from "../components/Card";
import { Link, NavLink } from "react-router-dom";
export default function Home() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const response = await fetch("posts.json");
        const data = await response.json();
        setPosts(data.posts || data);
      } catch {
        setErrorMessage("فشل تحميل المقالات");
      } finally {
        setIsLoading(false);
      }
    };

    loadPosts();
  }, []);

  return (
    <>
      <Index /> 

      <section className="home-articles-section py-5 text-light" dir="rtl">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
            <div>
              <h2 className="fw-bold display-6 mb-1">مقالات مختارة</h2>
              <p className=" mb-0">
                محتوى منتقى لبدء رحلة تَعَلُّمَك في التصوير.
              </p>
            </div>

            <Link to="/blogs" className=" bg-orange">
              عرض الكل ←
            </Link>
          </div>

          {isLoading && <p>جاري تحميل المقالات...</p>}
          {errorMessage && <p className="text-danger">{errorMessage}</p>}

          {!isLoading && !errorMessage &&
            posts.slice(0, 3).map((post, index) => (
              <Card key={post.id || index} post={post} />
            ))
          }

        </div>
      </section>
    </>
  );
}
