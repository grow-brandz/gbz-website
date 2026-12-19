import { useEffect, useState } from "react";
import { Navigate, useLocation, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import BlogCard, { blogImage } from "../components/blogCard";
import { PageSeo } from "../components/PageSeo.jsx";
import WordpressArticle from "../components/wordpressArticle";
import Loader from "../components/loader";
import { getCachedBlogPosts, loadBlogPosts } from "../services/blogApi.js";
import { getCanonicalPath } from "../utils/canonicalPaths.js";

function plainText(html) {
  return String(html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function sectionParagraphs(section) {
  const blocks = section?.description;
  if (!Array.isArray(blocks)) return [];

  return blocks
    .map((block) => (typeof block === "string" ? block : block?.description || ""))
    .map((text) => plainText(text))
    .filter(Boolean);
}

function postsExcept(posts, slug) {
  return posts.filter((post) => post.slug !== slug).slice(0, 3);
}

function BlogPost() {
  const { slug } = useParams();
  const location = useLocation();
  const canonicalPath = getCanonicalPath(location.pathname);
  const cachedPosts = getCachedBlogPosts() || [];
  const cachedPost = cachedPosts.find((post) => post.slug === slug) || null;

  const [fetchedPost, setFetchedPost] = useState(null);
  const [fetchedRelated, setFetchedRelated] = useState([]);
  const [loading, setLoading] = useState(!cachedPost);
  const [error, setError] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const post = cachedPost || fetchedPost;
  const relatedPosts = cachedPost
    ? postsExcept(cachedPosts, slug)
    : fetchedRelated;

  useEffect(() => {
    if (canonicalPath !== location.pathname || cachedPost) return;

    let cancelled = false;
    setLoading(true);
    setError(false);
    setNotFound(false);

    loadBlogPosts()
      .then((posts) => {
        if (cancelled) return;
        const match = posts.find((item) => item.slug === slug) || null;
        if (!match) {
          setFetchedPost(null);
          setNotFound(true);
        } else {
          setFetchedPost(match);
          setFetchedRelated(postsExcept(posts, slug));
        }
        setLoading(false);
      })
      .catch((fetchError) => {
        console.error("Error fetching blog:", fetchError);
        if (cancelled) return;
        setError(true);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug, cachedPost, canonicalPath, location.pathname]);

  if (canonicalPath !== location.pathname) {
    return (
      <Navigate
        replace
        to={{
          pathname: canonicalPath,
          search: location.search,
          hash: location.hash,
        }}
      />
    );
  }

  if (loading && !post) {
    return <Loader />;
  }

  if (error || notFound || !post) {
    const message = error
      ? "Unable to load this blog. Please try again."
      : "Blog not found.";

    return (
      <>
        <Helmet>
          <title>Blog | Growbrandz</title>
        </Helmet>
        <main className="blogInnerPage">
          <section className="container blogPostBody">
            <p>{message}</p>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <PageSeo
        title={`${post.title} | Growbrandz`}
        description={plainText(post.excerpt)}
        path={`/blog/${post.slug}`}
        ogImage={blogImage(post) || undefined}
        type="article"
      />
      <main className="blogInnerPage">
        <section className="blogPostHero">
          <div className="container blogPostHeroInner">
            <div className="blogPostHeroImage">
              <img src={blogImage(post)} alt={post.title} />
            </div>
            <div className="blogPostHeroContent">
              <h1>{post.title}</h1>
            </div>
          </div>
        </section>

        <WordpressArticle post={post} paragraphsFor={sectionParagraphs} />

        {relatedPosts.length > 0 && (
          <section className="container blogPostRelated">
            <h2>More From Blog</h2>
            <div className="blogGridCover">
              {relatedPosts.map((relatedPost) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}

export default BlogPost;
