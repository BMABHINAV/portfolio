import React, { useState } from 'react';
// Import all necessary icons
import { 
  Mail, Phone, Linkedin, Github, Server, Code, 
  Database, Award, BookOpen, Briefcase, GraduationCap, 
  Star, Menu, X, Trash2, PlusCircle
} from 'lucide-react';

// --- Data extracted from your resume ---
const portfolioData = {
  personal: {
    name: 'B.Μ. ABHINAV',
    phone: '7010511991',
    email: 'abhinavmurugan0@gmail.com',
    linkedin: 'https://www.linkedin.com/in/abhinav-b-m-b32b95329',
    github: 'BMABHINAV',
    summary: 'Seeking a Challenging Role To Utilise Skills And Experience in Contributing To Team Success',
  },
  education: [
    {
      degree: 'B.E. - Computer Science And Engineering',
      institution: 'Chennai Institute of Technology',
    },
    {
      degree: 'HSE (85.83%)',
      institution: 'Cambridge Matric Higher Secondary School, Krishnagiri',
    },
    {
      degree: 'SSLC (77.2%)',
      institution: 'Cambridge Matric Higher Secondary School, Krishnagiri',
    },
  ],
  skills: {
    languages: ['Python', 'C', 'C++', 'Java', 'JavaScript'],
    frontend: ['HTML5', 'CSS', 'React.js'],
    backend: ['Node.js'],
    frameworks: ['Django', 'Bootstrap'],
    databases: ['MongoDB', 'MySQL'],
  },
  projects: [
    {
      title: 'Trend Shelf Al (Intelligent Library Management System)',
      description: 'Developed a comprehensive Django application (trend_shelf_ai) for intelligent library inventory management and demand forecasting.',
      points: [
        'Engineered the library_ai app to predict book demand, assigning a percentage (0-100) and recommending actions (Acquire, Hold, or Deaccession).',
        'Created models to manage file uploads, data processing, and Al prediction history tracking.',
        'Built dashboards for data management, demand forecasting, inventory recommendations, and real-time monitoring.',
        'Integrated Django REST Framework for API endpoints.',
      ],
    },
    {
      title: 'Institution Information Website',
      description: 'Developed a website providing information about an institution, including images, course details, and prices.',
      points: [],
    },
  ],
  // Initial data for state - UPDATED WITH UPLOADED PDF FILENAMES
  // NOTE: Ensure these files are placed in the 'public' folder of your project.
  initialInternships: [
    {
      role: 'AI - ML Virtual Internship',
      company: 'Edu skills',
      image: '/ABHINAV B.M. 908241(AIML INTERNSHIP )CERTIFICATE.pdf' 
    },
  ],
  initialCertifications: [
    { 
      name: 'HDCA (Honours Diploma in Computer Application)', 
      image: '/HDCA Certificate.pdf' 
    },
    { 
      name: 'DFPD (Diploma in Python Full Stack Deveolpment)', 
      image: '/DFPD Certificate.pdf' 
    },
    { 
      name: 'Sun Java', 
      image: '/Sun Java Certificate.pdf' 
    },
    { 
      name: 'Mongodb Basics', 
      image: '/MONGO DB CERTIFICATES.pdf' 
    },
    { 
      name: 'Introduction To Cybersecurity', 
      image: '/Introduction to Cybersecurity CERTIFICATE.pdf' 
    },
    { 
      name: 'Introduction to Modern AI', 
      image: '/Introduction to Modern AI CERTIFICATE.pdf' 
    },
  ],
};

// --- Reusable Components ---

/**
 * Section Component
 * A reusable wrapper for content sections.
 * Updated to include an optional 'onAdd' prop for the Add button.
 */
const Section = ({ id, title, icon, children, className = "", onAdd }) => (
  <section id={id} className={`py-16 sm:py-20 ${className}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
        <h2 className="text-3xl font-bold flex items-center gap-3 text-gray-900 dark:text-white">
          {icon}
          {title}
        </h2>
        {onAdd && (
          <button 
            onClick={onAdd}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-full hover:bg-green-700 transition-colors shadow-sm"
            title="Add New Item"
          >
            <PlusCircle size={18} />
            Add New
          </button>
        )}
      </div>
      <div className="grid gap-8">
        {children}
      </div>
    </div>
  </section>
);

/**
 * Card Component
 * A reusable card for displaying content.
 * Updated to include an optional 'onDelete' prop.
 */
const Card = ({ children, className = "", onClick, onDelete }) => (
  <div 
    className={`group relative bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-[1.03] hover:shadow-xl ${className}`}
    onClick={onClick}
  >
    {onDelete && (
      <button
        onClick={(e) => {
          e.stopPropagation(); // Prevent triggering the card onClick
          onDelete();
        }}
        className="absolute top-2 right-2 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-all opacity-0 group-hover:opacity-100 z-10"
        title="Delete Item"
      >
        <Trash2 size={20} />
      </button>
    )}
    {children}
  </div>
);

/**
 * SkillPill Component
 */
const SkillPill = ({ skill }) => (
  <span className="inline-block bg-blue-600/10 dark:bg-blue-400/20 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium transition-transform hover:scale-110">
    {skill}
  </span>
);

/**
 * Modal Component
 * UPDATED: Now supports PDF display via iframe.
 */
const Modal = ({ imageUrl, onClose }) => {
  // Check if the file is a PDF based on extension
  const isPdf = imageUrl?.toLowerCase().endsWith('.pdf');

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose} 
    >
      <div 
        className="relative bg-white dark:bg-gray-800 p-4 rounded-lg shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()} 
      >
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 z-10 w-10 h-10 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all"
          aria-label="Close preview"
        >
          <X size={24} />
        </button>
        
        <div className="flex-1 w-full h-full overflow-hidden rounded bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
          {isPdf ? (
            <iframe 
              src={imageUrl} 
              title="Certificate Preview"
              className="w-full h-full border-none"
            />
          ) : (
            <img 
              src={imageUrl} 
              alt="Preview" 
              className="max-w-full max-h-full object-contain"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/FEE2E2/B91C1C?text=Image+Error'; }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

// --- Page Section Components ---

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  const NavLink = ({ href, children }) => (
    <a
      href={href}
      onClick={() => setIsMenuOpen(false)}
      className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
    >
      {children}
    </a>
  );

  return (
    <nav className="bg-white/80 dark:bg-gray-900/80 shadow-md sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400 tracking-tight">{portfolioData.personal.name}</span>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white dark:bg-gray-800 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink key={link.name} href={link.href}>
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  const { name, summary, github, linkedin, email, phone } = portfolioData.personal;

  return (
    <section id="home" className="py-24 sm:py-32 text-center bg-gradient-to-b from-blue-50 dark:from-blue-900/30 via-white dark:via-gray-950 to-gray-50 dark:to-gray-950">
      <div className="max-w-4xl mx-auto px-4">
        <img
          className="w-32 h-32 rounded-full mx-auto mb-6 shadow-lg border-4 border-white dark:border-gray-800"
          src={`https://placehold.co/256x256/EBF8FF/3B82F6?text=${name.substring(0, 1)}`}
          alt={name}
        />
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
          Hi, I'm {name}
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          {summary}
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href={`https://github.com/${github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gray-800 dark:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium shadow-md hover:bg-gray-900 dark:hover:bg-gray-600 transition-all transform hover:scale-105"
          >
            <Github size={20} />
            GitHub
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium shadow-md hover:bg-blue-700 transition-all transform hover:scale-105"
          >
            <Linkedin size={20} />
            LinkedIn
          </a>
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 px-6 py-3 rounded-lg font-medium shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-all transform hover:scale-105"
          >
            <Mail size={20} />
            Email
          </a>
          <a
            href={`tel:${phone}`}
            className="inline-flex items-center gap-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 px-6 py-3 rounded-lg font-medium shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600 transition-all transform hover:scale-105"
          >
            <Phone size={20} />
            Phone
          </a>
        </div>
      </div>
    </section>
  );
};

const About = () => (
    <section id="about" className="py-16 sm:py-20 text-center bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">About Me</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            I am a passionate Computer Science engineer with a strong foundation in web development,
            machine learning, and full-stack technologies. I thrive in challenging environments
            where I can leverage my skills in Python, JavaScript, and React to build innovative
            and successful projects.
        </p>
      </div>
    </section>
);

const Skills = () => {
  const { languages, frontend, backend, frameworks, databases } = portfolioData.skills;

  return (
    <Section id="skills" title="My Skills" icon={<Star size={28} />} className="bg-white dark:bg-gray-950">
      <Card>
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-800 dark:text-gray-100"><Code size={20} /> Programming Languages</h3>
        <div className="flex flex-wrap gap-3">
          {languages.map(skill => <SkillPill key={skill} skill={skill} />)}
        </div>
      </Card>
      
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-800 dark:text-gray-100"><Code size={20} /> Frontend</h3>
          <div className="flex flex-wrap gap-3">
            {frontend.map(skill => <SkillPill key={skill} skill={skill} />)}
          </div>
        </Card>
        <Card>
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-800 dark:text-gray-100"><Server size={20} /> Backend</h3>
          <div className="flex flex-wrap gap-3">
            {backend.map(skill => <SkillPill key={skill} skill={skill} />)}
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-800 dark:text-gray-100"><Code size={20} /> Frameworks & Libraries</h3>
          <div className="flex flex-wrap gap-3">
            {frameworks.map(skill => <SkillPill key={skill} skill={skill} />)}
          </div>
        </Card>
        <Card>
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-800 dark:text-gray-100"><Database size={20} /> Databases</h3>
          <div className="flex flex-wrap gap-3">
            {databases.map(skill => <SkillPill key={skill} skill={skill} />)}
          </div>
        </Card>
      </div>
    </Section>
  );
};

const Projects = () => (
  <Section id="projects" title="Projects" icon={<BookOpen size={28} />} className="bg-gray-50 dark:bg-gray-900/50">
    {portfolioData.projects.map((project) => (
      <Card key={project.title}>
        <h3 className="text-2xl font-semibold mb-3 text-blue-600 dark:text-blue-400">{project.title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
        {project.points && project.points.length > 0 && (
          <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
            {project.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        )}
      </Card>
    ))}
  </Section>
);

/**
 * Experience Component (Internships)
 * Updated to accept data, add handler, and delete handler.
 */
const Experience = ({ internships, setSelectedImage, onAdd, onDelete }) => (
  <Section 
    id="experience" 
    title="Internships" 
    icon={<Briefcase size={28} />} 
    className="bg-white dark:bg-gray-950"
    onAdd={onAdd}
  >
    {internships.length === 0 ? (
      <p className="text-center text-gray-500">No internships added yet.</p>
    ) : (
      internships.map((intern, index) => (
        <Card 
          key={`${intern.company}-${index}`}
          className="cursor-pointer"
          onClick={() => setSelectedImage(intern.image)}
          onDelete={() => onDelete(index)}
        >
          <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{intern.role}</h3>
          <p className="text-lg text-gray-600 dark:text-gray-300">{intern.company}</p>
          <p className="text-sm text-gray-500 mt-2 italic">(Click to view certificate)</p>
        </Card>
      ))
    )}
  </Section>
);

const Education = () => (
  <Section id="education" title="Education" icon={<GraduationCap size={28} />} className="bg-gray-50 dark:bg-gray-900/50">
    {portfolioData.education.map((edu) => (
      <Card key={edu.degree}>
        <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">{edu.degree}</h3>
        <p className="text-lg text-gray-600 dark:text-gray-300">{edu.institution}</p>
      </Card>
    ))}
  </Section>
);

/**
 * Certifications Component
 * Updated to accept data, add handler, and delete handler.
 */
const Certifications = ({ certifications, setSelectedImage, onAdd, onDelete }) => (
  <Section 
    id="certifications" 
    title="Certifications" 
    icon={<Award size={28} />} 
    className="bg-white dark:bg-gray-950"
    onAdd={onAdd}
  >
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {certifications.length === 0 ? (
        <p className="col-span-full text-center text-gray-500">No certifications added yet.</p>
      ) : (
        certifications.map((cert, index) => (
          <Card 
            key={`${cert.name}-${index}`}
            className="flex items-center space-x-4 cursor-pointer"
            onClick={() => setSelectedImage(cert.image)}
            onDelete={() => onDelete(index)}
          >
            <div className="flex-shrink-0">
              <Award className="text-blue-500" size={28} />
            </div>
            <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100 break-words w-full pr-6">{cert.name}</h3>
          </Card>
        ))
      )}
    </div>
  </Section>
);

const Footer = () => {
  const { email, phone, github, linkedin } = portfolioData.personal;
  
  return (
    <footer id="contact" className="bg-gray-900 dark:bg-gray-950 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">Get In Touch</h2>
        <div className="flex justify-center gap-6 flex-wrap mb-8">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 hover:text-blue-400 transition-colors"
          >
            <Mail size={20} /> {email}
          </a>
          <a
            href={`tel:${phone}`}
            className="inline-flex items-center gap-2 hover:text-blue-400 transition-colors"
          >
            <Phone size={20} /> {phone}
          </a>
        </div>
        <div className="flex justify-center gap-6 mb-8">
          <a
            href={`https://github.com/${github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github size={28} />
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={28} />
          </a>
        </div>
        <p className="text-gray-500">&copy; {new Date().getFullYear()} {portfolioData.personal.name}. All rights reserved.</p>
      </div>
    </footer>
  );
};

/**
 * Main App Component (App.jsx)
 */
export default function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  
  // Initialize state with data from portfolioData
  const [internships, setInternships] = useState(portfolioData.initialInternships);
  const [certifications, setCertifications] = useState(portfolioData.initialCertifications);

  // Handlers for Internships
  const handleAddInternship = () => {
    const role = prompt("Enter Internship Role:");
    if (!role) return;
    
    const company = prompt("Enter Company Name:");
    if (!company) return;
    
    const image = prompt("Enter Image URL (optional):", "https://placehold.co/600x400/EBF8FF/3B82F6?text=New+Internship");
    
    setInternships([...internships, { role, company, image: image || 'https://placehold.co/600x400/EBF8FF/3B82F6?text=No+Image' }]);
  };

  const handleDeleteInternship = (index) => {
    if (window.confirm("Are you sure you want to delete this internship?")) {
      const updatedInternships = [...internships];
      updatedInternships.splice(index, 1);
      setInternships(updatedInternships);
    }
  };

  // Handlers for Certifications
  const handleAddCertification = () => {
    const name = prompt("Enter Certificate Name:");
    if (!name) return;
    
    const image = prompt("Enter Image URL (optional):", "https://placehold.co/600x400/EBF8FF/3B82F6?text=New+Certificate");
    
    setCertifications([...certifications, { name, image: image || 'https://placehold.co/600x400/EBF8FF/3B82F6?text=No+Image' }]);
  };

  const handleDeleteCertification = (index) => {
    if (window.confirm("Are you sure you want to delete this certificate?")) {
      const updatedCertifications = [...certifications];
      updatedCertifications.splice(index, 1);
      setCertifications(updatedCertifications);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-inter antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        
        <Experience 
          internships={internships}
          setSelectedImage={setSelectedImage} 
          onAdd={handleAddInternship}
          onDelete={handleDeleteInternship}
        />
        
        <Education />
        
        <Certifications 
          certifications={certifications}
          setSelectedImage={setSelectedImage}
          onAdd={handleAddCertification}
          onDelete={handleDeleteCertification}
        />
      </main>
      <Footer />
      
      {selectedImage && <Modal imageUrl={selectedImage} onClose={() => setSelectedImage(null)} />}
    </div>
  );
}