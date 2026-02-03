import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

interface Project {
  id: number;
  slug: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

const Portfolio = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState('all');
  
  const projects: Project[] = [
    {
    id: 1,
    slug: "fusion-brand-identity",
    title: "Drunk Elephant",
    category: "Beauty",
    image: " Brand Cases/DE.jpg",
    description: "Complete brand identity redesign for tech startup."
  },
  {
    id: 7,
    slug: "glossier-glow",
    title: "Glossier",
    category: "Beauty",
    image: "Brand Cases/GSL.jpeg",
    description: "Drive awareness and engagement around Glossier’s dewy, natural look through creator-led storytelling."
  },
  {
    id: 8,
    slug: "fenty-bold-beauty",
    title: "Fenty Beauty",
    category: "Beauty",
    image: "Brand Cases/Fenty.jpeg",
    description: "Celebrate bold beauty choices and self-expression through inclusive product campaigns."
  },
  {
    id: 9,
    slug: "loreal-confidence-shades",
    title: "L’Oréal Paris",
    category: "Beauty",
    image: "Brand Cases/LP.jpg",
    description: "Highlight inclusivity and self-expression through diverse beauty campaigns."
  },

  {
    id: 11,
    slug: "jaded-london-style",
    title: "Jaded London",
    category: "Fashion",
    image: "Brand Cases/JL.jpg",
    description: "Boosted brand awareness through trend-led creator content."
  },
  
  {
    id: 13,
    slug: "meshki-viral-moments",
    title: "Meshki",
    category: "Fashion",
    image: "Brand Cases/Meshki.jpeg",
    description: "Created viral lifestyle content leading to $124.5K in tracked sales."
  },
 

  // Gaming
  
  {
    id: 15,
    slug: "ea-sports-strategy",
    title: "EA",
    category: "Gaming",
    image: "Brand Cases/EA.jpeg",
    description: "Campaign strategies for global reach and fan engagement."
  },


  // AI

  
  {
    id: 17,
    slug: "openai-ux-ai",
    title: "OpenAI",
    category: "AI",
    image: "Brand Cases/OA.jpeg",
    description: "Human-centered design work focused on enhancing usability of generative AI tools."
  },
  {
    id: 18,
    slug: "sora-ai-vision",
    title: "Sora",
    category: "AI",
    image: "Brand Cases/Sora.jpeg",
    description: "AI-driven video generation redefining creative storytelling."
  },

  // Tech
  
  {
    id: 19,
    slug: "apple-ecosystem-campaign",
    title: "Apple",
    category: "Tech",
    image: "Brand Cases/APPL.jpeg",
    description: "Brand campaigns showcasing seamless product ecosystem experiences."
  },

  {
    id: 21,
    slug: "microsoft-cloud-growth",
    title: "Microsoft",
    category: "Tech",
    image: "Brand Cases/MS.jpeg",
    description: "Enterprise-focused content to support cloud product adoption."
  },
  {
    id: 22,
    slug: "amex-tech-trust",
    title: "American Express",
    category: "Tech",
    image: "Brand Cases/AE.jpg",
    description: "Trust-centered tech communications and digital experiences for consumers and businesses."
  }
  ];
  
  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);
  
  const categories = ['all', ...new Set(projects.map(project => project.category))];
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      },
      { threshold: 0.1 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
  <section 
    id="portfolio" 
    ref={sectionRef}
    className="py-20 md:py-32 bg-gray-950 text-white opacity-0 transition-opacity duration-1000"
  >
    <div className="container mx-auto px-4 md:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Our <span className="text-red-600">Portfolio</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Explore our latest projects and see how we've helped brands across various industries achieve their goals.
        </p>
      </div>

      <div className="flex flex-wrap justify-center mb-12 gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveFilter(category)}
            className={`px-4 py-2 capitalize rounded-full transition-colors duration-300 ${
              activeFilter === category 
                ? 'bg-red-600 text-white' 
                : 'bg-transparent text-gray-400 hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Link 
            to={`/work/${project.slug}`}
            key={project.id} 
            className="group relative overflow-hidden bg-gray-900 rounded-3xl hover-lift"
          >
            <div className="overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="max-w-full h-auto object-contain transition-transform duration-500 group-hover:scale-105 mx-auto"
              />
            </div>
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-80 flex flex-col justify-center items-center p-6 transition-all duration-300 opacity-0 group-hover:opacity-100">
              <span className="text-red-600 uppercase text-sm tracking-wider mb-2">{project.category}</span>
              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-gray-400 text-center">{project.description}</p>
              <span 
                className="mt-4 inline-block border-b border-red-600 text-red-600 hover:text-white hover:border-white transition-colors duration-300"
              >
                View Case Study
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

};

export default Portfolio;