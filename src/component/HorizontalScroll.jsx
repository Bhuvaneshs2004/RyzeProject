import { useEffect, useRef, useState } from "react";
import "../Styles/HorizontalScroll.css";

const projects = [
  {
    id: "vercel",
    name: "VERCEL",
    type: "WEBSITE",
    year: "2K21",
    desc: "Joined forces with the guardian knights of PaaS on high-level marketing tasks.",
    color: "#0a0a0a",
    accent: "#ffffff",
    shape: "triangle",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: "ranboo",
    name: "RANBOO",
    type: "E-COMMERCE",
    year: "2K21",
    desc: "Reimagining the shopping experience for one of the cool kids.",
    color: "#111",
    accent: "#888",
    shape: "person",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: "dynaboard",
    name: "DYNABOARD",
    type: "WEBSITE",
    year: "2K21",
    desc: "Ushering in the new face of collaborative development.",
    color: "#0d1117",
    accent: "#58a6ff",
    shape: "app",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: "ai-lab",
    name: "AI LAB",
    type: "PLATFORM",
    year: "2K22",
    desc: "Building the future of intelligent digital products.",
    color: "#101010",
    accent: "#9f7aea",
    shape: "app",
    image:
      "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: "cloud",
    name: "CLOUD",
    type: "SYSTEM",
    year: "2K23",
    desc: "Modern cloud-first systems with premium architecture.",
    color: "#0b0b0b",
    accent: "#ffffff",
    shape: "triangle",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80",
  },
  {
    id: "future-ui",
    name: "FUTURE UI",
    type: "DESIGN",
    year: "2K24",
    desc: "Premium futuristic interface design and interactions.",
    color: "#111111",
    accent: "#ffffff",
    shape: "person",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&auto=format&fit=crop&q=80",
  },
];

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      {
        threshold: 0.15,
      }
    );

    if (ref.current) {
      obs.observe(ref.current);
    }

    return () => obs.disconnect();
  }, []);

  return (
    <article
      className={`project-card ${visible ? "visible" : ""}`}
      ref={ref}
      style={{ transitionDelay: `${index * 0.1}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="project-media">
        <div
          className="project-preview"
          style={{
            background: project.color,
            backgroundImage: `url(${project.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="project-overlay" />

          {project.shape === "person" && (
            <div className="proj-person">
              <div className="person-silhouette" />
            </div>
          )}

          {project.shape === "app" && (
            <div className="proj-app">
              <div className="app-bar" />
              <div className="app-row" />
              <div className="app-row short" />
            </div>
          )}

          {hovered && (
            <a href={`#${project.id}`} className="project-know-more">
              <span className="cta-dot" />
              KNOW MORE
            </a>
          )}
        </div>
      </div>

      <div className="project-info">
        <div className="project-meta-left">
          <span className="project-name">{project.name}</span>

          <span className="project-type-label">
            TYPE <strong>{project.type}</strong>
          </span>
        </div>

        <div className="project-meta-right">
          <span className="project-year">{project.year}</span>

          <span className="project-dash">——</span>

          <p className="project-desc">{project.desc}</p>
        </div>
      </div>
    </article>
  );
}

export default function HorizontalScroll() {
  const outerRef = useRef(null);
  const trackRef = useRef(null);

useEffect(() => {
  const outer = outerRef.current;
  const track = trackRef.current;

  if (!outer || !track) return;

  let current = 0;
  let target = 0;
  const ease = 0.08;
  let animationFrame;

  const update = () => {
    current += (target - current) * ease;

    if (track) {
      track.style.transform = `translate3d(${current}px, 0, 0)`;
    }

    animationFrame = requestAnimationFrame(update);
  };

  const onScroll = () => {
    if (!outer || !track) return;

    const rect = outer.getBoundingClientRect();
    const scrollable = outer.offsetHeight - window.innerHeight;

    if (scrollable <= 0) return;

    const progress = Math.min(
      1,
      Math.max(0, -rect.top / scrollable)
    );

    /* mobile + desktop responsive horizontal distance */
    const maxX = track.scrollWidth - window.innerWidth;

    target = -progress * maxX;
  };

  /* important for first render */
  onScroll();
  update();

  window.addEventListener("scroll", onScroll, {
    passive: true,
  });

  window.addEventListener("resize", onScroll);

  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    cancelAnimationFrame(animationFrame);
  };
}, []);

  return (
    <section
      className="showcase-outer"
      ref={outerRef}
      style={{
        height: `${projects.length * 100}vh`,
      }}
    >
      <div className="showcase-marquee">
        <div className="showcase-marquee-track">
          {["SHOWCASE", "SHOWCASE", "SHOWCASE", "SHOWCASE"].map(
            (text, index) => (
              <span key={index}>
                {text} /&nbsp;
              </span>
            )
          )}
        </div>
      </div>

      <div className="showcase-sticky">
        <div className="showcase-projects" ref={trackRef}>
          {projects.map((project, index) => (
            <div
              className="showcase-panel"
              key={`${project.id}-${index}`}
            >
              <ProjectCard
                project={project}
                index={index}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}