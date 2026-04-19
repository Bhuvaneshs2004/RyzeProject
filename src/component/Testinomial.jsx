// Testimonial.jsx
import React from "react";
import "../Styles/Testinomial.css";

const Testimonial = () => {
  const testimonials = [
    {
      id: 1,
      name: "John Smith",
      role: "Frontend Developer",
      message:
        "This service was amazing! The design quality and support were excellent.",
      image: "https://i.pravatar.cc/150?img=1",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      role: "UI/UX Designer",
      message:
        "I really loved the clean interface and smooth user experience. Highly recommended!",
      image: "https://i.pravatar.cc/150?img=2",
    },
    {
      id: 3,
      name: "David Lee",
      role: "Project Manager",
      message:
        "Professional work, fast delivery, and great communication throughout the project.",
      image: "https://i.pravatar.cc/150?img=3",
    },
  ];

  return (
    <section className="testimonial-section">
      <h2 className="testimonial-title">What Our Clients Say</h2>

      <div className="testimonial-container">
        {testimonials.map((item) => (
          <div className="testimonial-card" key={item.id}>
            <img
              src={item.image}
              alt={item.name}
              className="testimonial-image"
            />

            <p className="testimonial-message">"{item.message}"</p>

            <h3 className="testimonial-name">{item.name}</h3>
            <span className="testimonial-role">{item.role}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;