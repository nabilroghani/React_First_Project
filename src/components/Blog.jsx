
import "./blog.css";

export default function Blog() {
  const blogs = [
    {
      title: "Getting Started with React",
      date: "August 10, 2025",
      desc: "Learn the basics of React.js and why it's the best choice for modern web development.",
      link: "#",
    },
    {
      title: "Understanding JavaScript ES6+ Features",
      date: "August 5, 2025",
      desc: "A quick guide to ES6+ features like arrow functions, destructuring, and async/await.",
      link: "#",
    },
    {
      title: "Building REST APIs with Node.js",
      date: "July 28, 2025",
      desc: "Step-by-step guide to building secure and scalable APIs using Express.js.",
      link: "#",
    },
  ];

  return (
    <section className="blog" id="blog">
      <div className="blog-container">
        <h2>My Blog</h2>
        <p>Sharing my thoughts, tutorials, and experiences from the world of tech.</p>

        <div className="blog-grid">
          {blogs.map((blog, index) => (
            <div className="blog-card" key={index}>
              <h3>{blog.title}</h3>
              <small>{blog.date}</small>
              <p>{blog.desc}</p>
              <a href={blog.link} className="read-more">Read More →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
