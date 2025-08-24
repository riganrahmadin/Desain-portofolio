import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiFilter, FiSearch } from 'react-icons/fi';
import ScrollReveal from '../components/ScrollReveal';
import AnimatedButton from '../components/AnimatedButton';
import LoadingSpinner from '../components/LoadingSpinner';
import { useStaggerAnimation, fadeInUp, scaleIn } from '../hooks/useAnimations';

const ProjectsContainer = styled.div`
  min-height: 100vh;
  padding-top: 100px;
  background: ${props => props.theme.colors.background.primary};
`;

const ProjectsContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.md};
`;

const HeroSection = styled.section`
  text-align: center;
  margin-bottom: ${props => props.theme.spacing.xxl};
`;

const Title = styled(motion.h1)`
  font-size: ${props => props.theme.fontSizes.xxxl};
  font-weight: 700;
  background: ${props => props.theme.colors.gradient.primary};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const Subtitle = styled(motion.p)`
  font-size: ${props => props.theme.fontSizes.xl};
  color: ${props => props.theme.colors.text.secondary};
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const FilterSection = styled.section`
  margin-bottom: ${props => props.theme.spacing.xl};
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.lg};
  
  @media (min-width: ${props => props.theme.breakpoints.md}) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;

const SearchBar = styled.div`
  position: relative;
  max-width: 300px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  padding-left: 40px;
  background: ${props => props.theme.colors.background.secondary};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.md};
  color: ${props => props.theme.colors.text.primary};
  font-size: ${props => props.theme.fontSizes.md};
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
  }
  
  &::placeholder {
    color: ${props => props.theme.colors.text.secondary};
  }
`;

const SearchIcon = styled(FiSearch)`
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: ${props => props.theme.colors.text.secondary};
`;

const FilterButtons = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.sm};
  flex-wrap: wrap;
`;

const FilterButton = styled(motion.button)`
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.md};
  background: ${props => props.active ? props.theme.colors.primary : 'transparent'};
  color: ${props => props.active ? 'white' : props.theme.colors.text.secondary};
  border: 1px solid ${props => props.active ? props.theme.colors.primary : props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.full};
  font-size: ${props => props.theme.fontSizes.sm};
  cursor: pointer;
  transition: all ${props => props.theme.transitions.fast};
  
  &:hover {
    border-color: ${props => props.theme.colors.primary};
    color: ${props => props.theme.colors.primary};
  }
`;

const ProjectsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: ${props => props.theme.spacing.xl};
  margin-bottom: ${props => props.theme.spacing.xxl};
`;

const ProjectCard = styled(motion.div)`
  background: ${props => props.theme.colors.background.secondary};
  border-radius: ${props => props.theme.borderRadius.lg};
  overflow: hidden;
  border: 1px solid ${props => props.theme.colors.border};
  transition: all ${props => props.theme.transitions.normal};
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: ${props => props.theme.shadows.xl};
  }
`;

const ProjectImage = styled.div`
  height: 200px;
  background: ${props => props.image ? `url(${props.image})` : props.theme.colors.gradient.primary};
  background-size: cover;
  background-position: center;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.3);
    opacity: 0;
    transition: opacity ${props => props.theme.transitions.fast};
  }
  
  ${ProjectCard}:hover &::after {
    opacity: 1;
  }
`;

const ProjectContent = styled.div`
  padding: ${props => props.theme.spacing.lg};
`;

const ProjectTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: 600;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const ProjectDescription = styled.p`
  color: ${props => props.theme.colors.text.secondary};
  line-height: 1.6;
  margin-bottom: ${props => props.theme.spacing.md};
`;

const ProjectTech = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.spacing.xs};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const TechTag = styled.span`
  background: rgba(99, 102, 241, 0.1);
  color: ${props => props.theme.colors.primary};
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.sm};
  font-size: ${props => props.theme.fontSizes.xs};
  border: 1px solid rgba(99, 102, 241, 0.2);
`;

const ProjectActions = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.sm};
`;

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const { ref: projectsRef, controls: projectsControls } = useStaggerAnimation();

  const filters = ['all', 'web', 'mobile', 'desktop', 'api'];

  // Mock data - replace with API call
  const mockProjects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React, Node.js, and PostgreSQL. Features include user authentication, payment processing, and admin dashboard.',
      image: null,
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redux'],
      category: 'web',
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      featured: true
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      image: null,
      technologies: ['Vue.js', 'Express.js', 'MongoDB', 'Socket.io', 'Vuex'],
      category: 'web',
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      featured: false
    },
    {
      id: 3,
      title: 'Weather Mobile App',
      description: 'A React Native weather application with location-based forecasts, interactive maps, and push notifications.',
      image: null,
      technologies: ['React Native', 'TypeScript', 'Redux', 'Maps API'],
      category: 'mobile',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: true
    },
    {
      id: 4,
      title: 'REST API Service',
      description: 'A scalable REST API service with authentication, rate limiting, and comprehensive documentation.',
      image: null,
      technologies: ['Node.js', 'Express.js', 'JWT', 'Swagger', 'Docker'],
      category: 'api',
      githubUrl: 'https://github.com',
      liveUrl: 'https://api.example.com',
      featured: false
    },
    {
      id: 5,
      title: 'Desktop Analytics Tool',
      description: 'A desktop application for data analytics and visualization built with Electron and D3.js.',
      image: null,
      technologies: ['Electron', 'React', 'D3.js', 'Chart.js', 'SQLite'],
      category: 'desktop',
      githubUrl: 'https://github.com',
      liveUrl: null,
      featured: false
    },
    {
      id: 6,
      title: 'Portfolio Website',
      description: 'A responsive portfolio website with modern animations and smooth transitions.',
      image: null,
      technologies: ['React', 'Styled Components', 'Framer Motion', 'Node.js'],
      category: 'web',
      githubUrl: 'https://github.com',
      liveUrl: 'https://portfolio.example.com',
      featured: true
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setProjects(mockProjects);
      setFilteredProjects(mockProjects);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = projects;
    
    // Filter by category
    if (activeFilter !== 'all') {
      filtered = filtered.filter(project => project.category === activeFilter);
    }
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(project => 
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    setFilteredProjects(filtered);
  }, [projects, activeFilter, searchTerm]);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  if (loading) {
    return (
      <ProjectsContainer>
        <LoadingSpinner text="Loading projects..." />
      </ProjectsContainer>
    );
  }

  return (
    <ProjectsContainer>
      <ProjectsContent>
        <HeroSection>
          <ScrollReveal direction="up">
            <Title
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              My Projects
            </Title>
          </ScrollReveal>
          
          <ScrollReveal direction="up" delay={0.2}>
            <Subtitle
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              A collection of projects that showcase my skills and passion for development.
            </Subtitle>
          </ScrollReveal>
        </HeroSection>

        <FilterSection>
          <SearchBar>
            <SearchIcon size={16} />
            <SearchInput
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </SearchBar>
          
          <FilterButtons>
            {filters.map(filter => (
              <FilterButton
                key={filter}
                active={activeFilter === filter}
                onClick={() => handleFilterChange(filter)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </FilterButton>
            ))}
          </FilterButtons>
        </FilterSection>

        <ProjectsGrid ref={projectsRef}>
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <ScrollReveal key={project.id} direction="up" delay={index * 0.1}>
                <ProjectCard
                  layout
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <ProjectImage image={project.image} />
                  
                  <ProjectContent>
                    <ProjectTitle>{project.title}</ProjectTitle>
                    <ProjectDescription>{project.description}</ProjectDescription>
                    
                    <ProjectTech>
                      {project.technologies.map((tech, techIndex) => (
                        <TechTag key={techIndex}>{tech}</TechTag>
                      ))}
                    </ProjectTech>
                    
                    <ProjectActions>
                      <AnimatedButton
                        variant="primary"
                        size="sm"
                        onClick={() => window.open(project.githubUrl, '_blank')}
                      >
                        <FiGithub size={16} />
                        Code
                      </AnimatedButton>
                      
                      {project.liveUrl && (
                        <AnimatedButton
                          variant="secondary"
                          size="sm"
                          onClick={() => window.open(project.liveUrl, '_blank')}
                        >
                          <FiExternalLink size={16} />
                          Live Demo
                        </AnimatedButton>
                      )}
                    </ProjectActions>
                  </ProjectContent>
                </ProjectCard>
              </ScrollReveal>
            ))}
          </AnimatePresence>
        </ProjectsGrid>

        {filteredProjects.length === 0 && (
          <ScrollReveal direction="up">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ textAlign: 'center', padding: '60px 20px' }}
            >
              <h3 style={{ color: '#64748b', marginBottom: '16px' }}>No projects found</h3>
              <p style={{ color: '#94a3b8' }}>Try adjusting your search or filter criteria.</p>
            </motion.div>
          </ScrollReveal>
        )}
      </ProjectsContent>
    </ProjectsContainer>
  );
};

export default Projects;