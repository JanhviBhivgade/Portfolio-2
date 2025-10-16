export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Payroll Expense Manager",
      description: "A comprehensive payroll management system with expense tracking and reporting features.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      link: "https://payroll-system-sepia.vercel.app/"
    },
    {
      id: 2,
      title: "Netflix Dashboard",
      description: "Interactive dashboard for Netflix-style content management with analytics and user insights.",
      image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      link: "https://netflix-dashboard.vercel.app/"
    },
    {
      id: 3,
      title: "Hotel Booking Platform",
      description: "Full-featured hotel booking website with search, filtering, and reservation management.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      link: "https://hotel-booking-website-silk.vercel.app/"
    },
    {
      id: 4,
      title: "Climate Tracker",
      description: "Dynamic weather application with climate data visualization and forecasting features.",
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      link: "https://climate-tracker-liart.vercel.app/"
    },
    {
      id: 5,
      title: "Personal Portfolio",
      description: "Modern portfolio website showcasing projects, skills, and professional experience.",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      link: "htps://portfolio-janhvi-delta.vercel.app/"
    }
  ];

  return (
    <section className="w-full py-12 md:py-20 px-4 md:px-8 lg:px-20 bg-gray-50 text-gray-800 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h2 
          className="text-4xl md:text-5xl font-bold text-center mb-4"
          style={{ fontFamily: "'Courier New', monospace", color: '#16a34a' }}
        >
          Projects
        </h2>
        <p 
          className="text-center text-gray-600 text-sm md:text-base mb-16 max-w-2xl mx-auto"
          style={{ fontFamily: "'Courier New', monospace" }}
        >
          Explore my latest work showcasing innovative solutions and creative problem-solving across various domains
        </p>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 
                    className="text-lg md:text-xl font-semibold mb-3 text-gray-800 group-hover:text-green-600 transition-colors"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    {project.title}
                  </h3>
                  <p 
                    className="text-gray-600 text-sm leading-relaxed"
                    style={{ fontFamily: "'Courier New', monospace" }}
                  >
                    {project.description}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}