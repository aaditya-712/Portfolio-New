import { useState } from 'react';
import { Save, LogOut, Plus, Trash2 } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  status: string;
}

interface Certificate {
  title: string;
  image: string;
}

interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
  read: boolean;
}

const AdminDashboard = ({ onLogout }: { onLogout: () => void }) => {
  const [activeTab, setActiveTab] = useState('about');
  const [saveStatus, setSaveStatus] = useState('');

  // Load initial data from localStorage
  const loadInitialData = () => {
    const saved = localStorage.getItem('portfolioData');
    return saved ? JSON.parse(saved) : {};
  };

  const defaultAbout = {
    bio: "I'm a dedicated Java backend developer with a passion for building scalable, reliable systems. My journey in software development began with a fascination for problem-solving and has evolved into expertise in creating robust backend architectures.",
    additionalBio: "Currently expanding my skills toward Spring Boot, RestAPI's, Maven. I enjoy working with modern technologies and frameworks to bring innovative ideas to life. When I'm not coding, you'll find me exploring new technologies, solving DSA problems, or working on personal projects.",
    timeline: [
      {
        year: '2025',
        title: 'Backend Specialization',
        description: 'Mastered Java Spring Boot, RESTful APIs, and database management',
      },
      {
        year: '2024',
        title: 'Full-Stack Development Journey',
        description: 'Expanding skills to frontend technologies and exploring modern web development',
      },
      {
        year: '2022-2026',
        title: 'BTech in Computer Science & Engineering',
        description: 'Foundation in programming, algorithms, and software engineering principles',
      },
      {
        year: '2022',
        title: 'High School',
        description: 'Completed my high school by securing 89.50%',
      },
    ]
  };

  // About Section
  const [aboutData, setAboutData] = useState(() => {
    const saved = loadInitialData();
    return saved.about || defaultAbout;
  });

  // Projects Section - Load from JSON or use defaults
  const defaultProjects = [
    {
      title: 'Online Election Voting System',
      description: 'It is my Final Year Project. A secure online voting system that allows users to register, vote, and view results in real-time.',
      tech: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
      github: '',
      demo: '',
      status: 'In Progress'
    },
    {
      title: 'Wedding Invitation',
      description: 'It was a wedding invite project I made as a freelancer. This client wanted some unique invitation ASAP.',
      tech: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
      github: '',
      demo: 'https://bhushan-weds-vaishnavi.netlify.app/',
      status: 'Completed'
    },
    {
      title: 'Rock Paper Scissors Game',
      description: 'Traditional Rock Paper Scissors Game which also keeps track of Wins, Loses and Ties.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/aaditya-712/Rock-Paper-Scissors',
      demo: 'https://aaditya-712.github.io/Rock-Paper-Scissors/',
      status: 'Completed'
    },
    {
      title: 'To Do List',
      description: 'This is a todo list where you can manage tasks like adding and deleting tasks.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/aaditya-712/To-do-List',
      demo: 'https://aaditya-712.github.io/To-do-List/',
      status: 'Completed'
    },
    {
      title: 'Dice Game',
      description: 'The Dice game is like flip a coin to see who won. In this game two dice are rolled and the dice with greater number wins.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/aaditya-712/Dice-Game',
      demo: 'https://aaditya-712.github.io/Dice-Game/Dice_Game/',
      status: 'Completed'
    },
    {
      title: 'Drum Kit',
      description: 'Its a drum kit that play different instrument with keyboard keys.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/aaditya-712/Drum-Kit',
      demo: 'https://aaditya-712.github.io/Drum-Kit/',
      status: 'Completed'
    },
    {
      title: 'TinDog - Tinder for Dogs',
      description: 'Its the landing page for tinder for dogs made while learning Frontend Web Technologies from Udemy.',
      tech: ['HTML', 'CSS'],
      github: 'https://github.com/aaditya-712/TinDog',
      demo: 'https://aaditya-712.github.io/TinDog/',
      status: 'Completed'
    },
    {
      title: 'Basic Calculator',
      description: 'A beautiful weather application with location-based forecasts, offline caching, and material design principles.',
      tech: ['HTML', 'CSS'],
      github: 'https://github.com/aaditya-712/CodSoft/tree/main/Calculator',
      demo: 'https://aaditya-712.github.io/CodSoft/Calculator/',
      status: 'Completed'
    },
    {
      title: 'Portfolio',
      description: 'Created a Portfolio Website a task for internship at CodSoft',
      tech: ['HTML', 'CSS', 'JavaScript', 'BootStrap'],
      github: 'https://github.com/aaditya-712/CodSoft/tree/main/Portfolio',
      demo: 'https://aaditya-712.github.io/CodSoft/Portfolio/',
      status: 'Completed'
    }
  ];

  const [projectsData, setProjectsData] = useState(() => {
    const saved = loadInitialData();
    return saved.projects || defaultProjects;
  });

  // Skills Section
  const defaultSkills = [
    {
      title: 'Backend Development',
      skills: ['Java', 'Spring Boot', 'Servlets', 'REST APIs', 'Maven']
    },
    {
      title: 'Database & Storage',
      skills: ['MySQL', 'MongoDB', 'SQL']
    },
    {
      title: 'Frontend Technologies',
      skills: ['JavaScript', 'React', 'TypeScript', 'HTML/CSS', 'Tailwind CSS', 'Bootstrap']
    },
    {
      title: 'Tools',
      skills: ['Git/GitHub', 'Postman', 'IntelliJ IDEA', 'VS Code']
    }
  ];

  const [skillsData, setSkillsData] = useState(() => {
    const saved = loadInitialData();
    return saved.skills || defaultSkills;
  });

  // Contact Section
  const defaultContact = {
    email: 'aadityagdeshmukh9975@gmail.com',
    phone: '+91 7588080016',
    location: 'Nashik, India',
    bio: "I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology. Feel free to reach out!",
    github: 'https://github.com/aaditya-712',
    linkedin: 'https://www.linkedin.com/in/aaditya-deshmukh-05a587262/',
    leetcode: 'https://leetcode.com/u/aadityagdeshmukh9975/'
  };

  const [contactData, setContactData] = useState(() => {
    const saved = loadInitialData();
    return saved.contact || defaultContact;
  });

  // Messages Section
  const [messagesData, setMessagesData] = useState<Message[]>(() => {
    const saved = loadInitialData();
    return saved.messages || [];
  });

  // Certificates Section
  const defaultCertificates: Certificate[] = [
    { title: 'AI-agents', image: 'AI-agents.jpg' },
    { title: 'AWS', image: 'AWS.png' },
    { title: 'Basic-Computer-Science', image: 'Basic-Computer-Science.jpg' },
    { title: 'C', image: 'C.jpg' },
    { title: 'Cloud-Essentials', image: 'Cloud-Essentials.jpg' },
    { title: 'Consulatathon', image: 'Consulatathon.jpg' },
    { title: 'CPP', image: 'CPP.jpg' },
    { title: 'css-certificate', image: 'css-certificate.jpg' },
    { title: 'EF-SET', image: 'EF-SET.jpg' },
    { title: 'Java-Technohack', image: 'Java-Technohack.jpg' },
    { title: 'java_basic', image: 'java_basic.jpg' },
    { title: 'Leads-Club', image: 'Leads-Club.jpg' },
    { title: 'MATLAB', image: 'MATLAB.jpg' },
    { title: 'NPTEL25GE11S115350017304546787', image: 'NPTEL25GE11S115350017304546787.jpg' },
    { title: 'NXT-Wave', image: 'NXT-Wave.png' },
    { title: 'problem_solving_basic-certificate', image: 'problem_solving_basic-certificate.jpg' },
    { title: 'python_basic', image: 'python_basic.jpg' },
    { title: 'ui-ux', image: 'ui-ux.png' },
    { title: 'Unstop-Talent-Park', image: 'Unstop-Talent-Park.jpg' },
    { title: 'Web-Design-Python-and-MySQL', image: 'Web-Design-Python-and-MySQL.jpg' },
    { title: 'Web-Dev', image: 'Web-Dev.jpg' }
  ];

  const [certificatesData, setCertificatesData] = useState<Certificate[]>(() => {
    const saved = loadInitialData();
    return saved.certificates || defaultCertificates;
  });

  const handleSaveData = () => {
    const allData = {
      about: aboutData,
      projects: projectsData,
      skills: skillsData,
      contact: contactData,
      certificates: certificatesData,
      messages: messagesData
    };
    localStorage.setItem('portfolioData', JSON.stringify(allData));
    setSaveStatus('Saved successfully!');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  // About Tab
  const renderAboutTab = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Bio</label>
        <textarea
          value={aboutData.bio}
          onChange={(e) => setAboutData({ ...aboutData, bio: e.target.value })}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-400 h-24"
          placeholder="Enter bio"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Additional Bio</label>
        <textarea
          value={aboutData.additionalBio}
          onChange={(e) => setAboutData({ ...aboutData, additionalBio: e.target.value })}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-400 h-24"
          placeholder="Enter additional bio"
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-white">Timeline Items</h3>
          <button
            onClick={() => {
              const newTimeline = [{
                year: new Date().getFullYear().toString(),
                title: 'New Timeline Entry',
                description: 'Description here'
              }, ...aboutData.timeline];
              setAboutData({ ...aboutData, timeline: newTimeline });
            }}
            className="flex items-center gap-1 px-3 py-1 bg-cyan-500/20 border border-cyan-500 rounded text-cyan-400 hover:bg-cyan-500/30 text-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Timeline
          </button>
        </div>
        <div className="max-h-96 overflow-y-auto space-y-4 border border-gray-700 rounded-lg p-4 bg-gray-900/30">
          {aboutData.timeline.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No timeline items. Click "Add Timeline" to create one.</p>
          ) : (
            aboutData.timeline.map((item, idx) => (
              <div key={idx} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <input
                  type="text"
                  value={item.year}
                  onChange={(e) => {
                    const newTimeline = [...aboutData.timeline];
                    newTimeline[idx].year = e.target.value;
                    setAboutData({ ...aboutData, timeline: newTimeline });
                  }}
                  className="w-full px-3 py-2 bg-gray-900 border border-gray-600 rounded mb-2 text-white text-sm"
                  placeholder="Year"
                />
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => {
                    const newTimeline = [...aboutData.timeline];
                    newTimeline[idx].title = e.target.value;
                    setAboutData({ ...aboutData, timeline: newTimeline });
                  }}
                  className="w-full px-3 py-2 bg-gray-900 border border-gray-600 rounded mb-2 text-white text-sm"
                  placeholder="Title"
                />
                <textarea
                  value={item.description}
                  onChange={(e) => {
                    const newTimeline = [...aboutData.timeline];
                    newTimeline[idx].description = e.target.value;
                    setAboutData({ ...aboutData, timeline: newTimeline });
                  }}
                  className="w-full px-3 py-2 bg-gray-900 border border-gray-600 rounded text-white text-sm h-16"
                  placeholder="Description"
                />
                <button
                  onClick={() => {
                    const newTimeline = aboutData.timeline.filter((_, i) => i !== idx);
                    setAboutData({ ...aboutData, timeline: newTimeline });
                  }}
                  className="mt-2 text-red-400 hover:text-red-300 text-sm flex items-center gap-1"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  // Projects Tab
  const renderProjectsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-white">Projects ({projectsData.length})</h3>
        <button
          onClick={() => {
            const newProject: Project = {
              title: 'New Project',
              description: 'Project description',
              tech: ['Technology'],
              github: '',
              demo: '',
              status: 'In Progress'
            };
            setProjectsData([newProject, ...projectsData]);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 border border-cyan-500 rounded-lg text-cyan-400 hover:bg-cyan-500/30 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>
      
      <div className="max-h-96 overflow-y-auto space-y-4 border border-gray-700 rounded-lg p-4 bg-gray-900/30">
        {projectsData.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No projects. Click "Add Project" to create one.</p>
        ) : (
          projectsData.map((project, idx) => (
            <div key={idx} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 space-y-3">
              <div className="flex justify-between items-start">
                <h4 className="text-white font-semibold flex-1">Project {idx + 1}</h4>
                <button
                  onClick={() => {
                    const newProjects = projectsData.filter((_, i) => i !== idx);
                    setProjectsData(newProjects);
                  }}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <input
                type="text"
                value={project.title}
                onChange={(e) => {
                  const newProjects = [...projectsData];
                  newProjects[idx].title = e.target.value;
                  setProjectsData(newProjects);
                }}
                className="w-full px-3 py-2 bg-gray-900 border border-gray-600 rounded text-white text-sm"
                placeholder="Project Title"
              />
              <textarea
                value={project.description}
                onChange={(e) => {
                  const newProjects = [...projectsData];
                  newProjects[idx].description = e.target.value;
                  setProjectsData(newProjects);
                }}
                className="w-full px-3 py-2 bg-gray-900 border border-gray-600 rounded text-white text-sm h-16"
                placeholder="Project Description"
              />
              <input
                type="text"
                value={project.tech.join(', ')}
                onChange={(e) => {
                  const newProjects = [...projectsData];
                  newProjects[idx].tech = e.target.value.split(',').map(t => t.trim());
                  setProjectsData(newProjects);
                }}
                className="w-full px-3 py-2 bg-gray-900 border border-gray-600 rounded text-white text-sm"
                placeholder="Technologies (comma separated)"
              />
              <input
                type="text"
                value={project.github}
                onChange={(e) => {
                  const newProjects = [...projectsData];
                  newProjects[idx].github = e.target.value;
                  setProjectsData(newProjects);
                }}
                className="w-full px-3 py-2 bg-gray-900 border border-gray-600 rounded text-white text-sm"
                placeholder="GitHub URL"
              />
              <input
                type="text"
                value={project.demo}
                onChange={(e) => {
                  const newProjects = [...projectsData];
                  newProjects[idx].demo = e.target.value;
                  setProjectsData(newProjects);
                }}
                className="w-full px-3 py-2 bg-gray-900 border border-gray-600 rounded text-white text-sm"
                placeholder="Demo URL"
              />
              <select
                value={project.status}
                onChange={(e) => {
                  const newProjects = [...projectsData];
                  newProjects[idx].status = e.target.value;
                  setProjectsData(newProjects);
                }}
                className="w-full px-3 py-2 bg-gray-900 border border-gray-600 rounded text-white text-sm"
              >
                <option value="Completed">Completed</option>
                <option value="In Progress">In Progress</option>
              </select>
            </div>
          ))
        )}
      </div>
    </div>
  );

  // Skills Tab
  const renderSkillsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-white">Skill Categories ({skillsData.length})</h3>
        <button
          onClick={() => {
            const newCategory = {
              title: 'New Category',
              skills: ['Skill 1', 'Skill 2']
            };
            setSkillsData([...skillsData, newCategory]);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 border border-cyan-500 rounded-lg text-cyan-400 hover:bg-cyan-500/30 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      <div className="max-h-96 overflow-y-auto space-y-4 border border-gray-700 rounded-lg p-4 bg-gray-900/30">
        {skillsData.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No skill categories. Click "Add Category" to create one.</p>
        ) : (
          skillsData.map((category, idx) => (
            <div key={idx} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
              <div className="flex justify-between items-center mb-3">
                <input
                  type="text"
                  value={category.title}
                  onChange={(e) => {
                    const newSkills = [...skillsData];
                    newSkills[idx].title = e.target.value;
                    setSkillsData(newSkills);
                  }}
                  className="flex-1 px-3 py-2 bg-gray-900 border border-gray-600 rounded text-white font-semibold"
                  placeholder="Category Title"
                />
                <button
                  onClick={() => {
                    const newSkills = skillsData.filter((_, i) => i !== idx);
                    setSkillsData(newSkills);
                  }}
                  className="ml-2 text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2 mb-3">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="flex gap-2">
                    <input
                      type="text"
                      value={skill}
                      onChange={(e) => {
                        const newSkills = [...skillsData];
                        newSkills[idx].skills[skillIdx] = e.target.value;
                        setSkillsData(newSkills);
                      }}
                      className="flex-1 px-3 py-2 bg-gray-900 border border-gray-600 rounded text-white text-sm"
                      placeholder="Skill"
                    />
                    <button
                      onClick={() => {
                        const newSkills = [...skillsData];
                        newSkills[idx].skills = newSkills[idx].skills.filter((_, i) => i !== skillIdx);
                        setSkillsData(newSkills);
                      }}
                      className="text-red-400 hover:text-red-300 px-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => {
                  const newSkills = [...skillsData];
                  newSkills[idx].skills.push('New Skill');
                  setSkillsData(newSkills);
                }}
                className="text-sm text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Add Skill
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );

  // Messages Tab
  const renderMessagesTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-white">Messages Inbox ({messagesData.length})</h3>
        {messagesData.length > 0 && (
          <button
            onClick={() => {
              const allRead = messagesData.map(msg => ({ ...msg, read: true }));
              setMessagesData(allRead);
            }}
            className="text-xs px-3 py-1 bg-cyan-500/20 border border-cyan-500 rounded text-cyan-400 hover:bg-cyan-500/30 transition-colors"
          >
            Mark All as Read
          </button>
        )}
      </div>

      <div className="max-h-96 overflow-y-auto space-y-4 border border-gray-700 rounded-lg p-4 bg-gray-900/30">
        {messagesData.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No messages yet. Messages from your contact form will appear here.</p>
        ) : (
          messagesData.map((msg, idx) => (
            <div
              key={msg.id}
              className={`p-4 rounded-lg border ${
                msg.read
                  ? 'bg-gray-800/30 border-gray-700'
                  : 'bg-cyan-500/10 border-cyan-500/50'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-white font-semibold">{msg.name}</h4>
                    {!msg.read && (
                      <span className="px-2 py-0.5 bg-cyan-500 text-white text-xs rounded-full">
                        NEW
                      </span>
                    )}
                  </div>
                  <p className="text-cyan-400 text-sm">{msg.email}</p>
                  <p className="text-gray-400 text-xs mt-1">{msg.timestamp}</p>
                </div>
                <button
                  onClick={() => {
                    const newMessages = messagesData.filter((_, i) => i !== idx);
                    setMessagesData(newMessages);
                  }}
                  className="text-red-400 hover:text-red-300 ml-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-gray-300 text-sm mb-3 bg-gray-900/50 p-3 rounded">
                {msg.message}
              </p>

              <button
                onClick={() => {
                  const newMessages = [...messagesData];
                  newMessages[idx].read = !newMessages[idx].read;
                  setMessagesData(newMessages);
                }}
                className={`text-xs px-3 py-1 rounded transition-colors ${
                  msg.read
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-cyan-500/20 border border-cyan-500 text-cyan-400 hover:bg-cyan-500/30'
                }`}
              >
                {msg.read ? 'Mark as Unread' : 'Mark as Read'}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );

  // Certificates Tab
  const renderCertificatesTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-white">Certificates ({certificatesData.length})</h3>
        <button
          onClick={() => {
            const newCertificate: Certificate = {
              title: 'New Certificate',
              image: 'certificate.jpg'
            };
            setCertificatesData([newCertificate, ...certificatesData]);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 border border-cyan-500 rounded-lg text-cyan-400 hover:bg-cyan-500/30 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Certificate
        </button>
      </div>
      
      <div className="max-h-96 overflow-y-auto space-y-4 border border-gray-700 rounded-lg p-4 bg-gray-900/30">
        {certificatesData.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No certificates. Click "Add Certificate" to create one.</p>
        ) : (
          certificatesData.map((cert, idx) => (
            <div key={idx} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 space-y-3">
              <div className="flex justify-between items-start">
                <h4 className="text-white font-semibold flex-1">Certificate {idx + 1}</h4>
                <button
                  onClick={() => {
                    const newCerts = certificatesData.filter((_, i) => i !== idx);
                    setCertificatesData(newCerts);
                  }}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Certificate Title</label>
                <input
                  type="text"
                  value={cert.title}
                  onChange={(e) => {
                    const newCerts = [...certificatesData];
                    newCerts[idx].title = e.target.value;
                    setCertificatesData(newCerts);
                  }}
                  className="w-full px-3 py-2 bg-gray-900 border border-gray-600 rounded text-white text-sm"
                  placeholder="Certificate Title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Image Filename</label>
                <input
                  type="text"
                  value={cert.image}
                  onChange={(e) => {
                    const newCerts = [...certificatesData];
                    newCerts[idx].image = e.target.value;
                    setCertificatesData(newCerts);
                  }}
                  className="w-full px-3 py-2 bg-gray-900 border border-gray-600 rounded text-white text-sm"
                  placeholder="e.g., certificate.jpg"
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  // Contact Tab
  const renderContactTab = () => (
    <div className="space-y-6 max-h-96 overflow-y-auto pr-4">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
        <input
          type="email"
          value={contactData.email}
          onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-400"
          placeholder="Email"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
        <input
          type="tel"
          value={contactData.phone}
          onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-400"
          placeholder="Phone"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
        <input
          type="text"
          value={contactData.location}
          onChange={(e) => setContactData({ ...contactData, location: e.target.value })}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-400"
          placeholder="Location"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Bio</label>
        <textarea
          value={contactData.bio}
          onChange={(e) => setContactData({ ...contactData, bio: e.target.value })}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-400 h-20"
          placeholder="Bio"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">GitHub URL</label>
        <input
          type="text"
          value={contactData.github}
          onChange={(e) => setContactData({ ...contactData, github: e.target.value })}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-400"
          placeholder="GitHub URL"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">LinkedIn URL</label>
        <input
          type="text"
          value={contactData.linkedin}
          onChange={(e) => setContactData({ ...contactData, linkedin: e.target.value })}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-400"
          placeholder="LinkedIn URL"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">LeetCode URL</label>
        <input
          type="text"
          value={contactData.leetcode}
          onChange={(e) => setContactData({ ...contactData, leetcode: e.target.value })}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-400"
          placeholder="LeetCode URL"
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">
            Admin <span className="text-cyan-400">Dashboard</span>
          </h1>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-600/20 border border-red-600 rounded-lg text-red-400 hover:bg-red-600/30 transition-colors"
          >
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>

        {saveStatus && (
          <div className="mb-4 p-4 bg-green-600/20 border border-green-600 rounded-lg text-green-400">
            {saveStatus}
          </div>
        )}

        <div className="bg-gray-900/50 border border-gray-700 rounded-lg overflow-hidden">
          <div className="flex border-b border-gray-700 overflow-x-auto">
            {['about', 'projects', 'skills', 'certificates', 'messages', 'contact'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 min-w-max px-6 py-4 font-semibold capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-cyan-400 border-b-2 border-cyan-400'
                    : 'text-gray-400 hover:text-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-8">
            {activeTab === 'about' && renderAboutTab()}
            {activeTab === 'projects' && renderProjectsTab()}
            {activeTab === 'skills' && renderSkillsTab()}
            {activeTab === 'certificates' && renderCertificatesTab()}
            {activeTab === 'messages' && renderMessagesTab()}
            {activeTab === 'contact' && renderContactTab()}
          </div>
        </div>

        <div className="mt-8 flex gap-4 justify-end">
          <button
            onClick={handleSaveData}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all"
          >
            <Save className="w-5 h-5" /> Save All Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;