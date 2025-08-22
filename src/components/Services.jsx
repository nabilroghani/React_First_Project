
import "./services.css";

export default function Services() {
  const services = [
    {
      title: "Web Development",
      desc: "Building responsive, fast, and user-friendly websites with modern technologies.",
      icon: "💻",
    },
    {
      title: "UI/UX Design",
      desc: "Designing clean and engaging user interfaces to deliver the best user experience.",
      icon: "🎨",
    },
    {
      title: "Backend Development",
      desc: "Developing secure and scalable backend systems with Node.js and Express.",
      icon: "⚙️",
    },
    {
      title: "React Applications",
      desc: "Creating modern single-page applications with React and TypeScript.",
      icon: "⚛️",
    },
  ];

  return (
    <section className="services" id="services">
      <div className="services-container">
        <h2>My Services</h2>
        <p>Here are the main areas where I can help you grow your business:</p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
