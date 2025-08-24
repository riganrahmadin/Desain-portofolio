import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink, FiCode, FiEye, FiFilter } from 'react-icons/fi';
import Head from 'next/head';

const ProjectsContainer = styled.div`
  min-height: 100vh;
  padding-top: 70px;
`;

const ProjectsSection = styled.section`
  padding: ${props => props.theme.spacing['3xl']} 0;
`;

const ProjectsContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.md};
`;

const SectionTitle = styled(motion.h1)`
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: 700;
  text-align: center;
  margin-bottom: ${props => props.theme.spacing.md};
  
  .gradient-text {
    background: ${props => props.theme.colors.gradient.primary};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const SectionDescription = styled(motion.p)`
  font-size: ${props => props.theme.fontSizes.lg};
  color: ${props => props.theme.colors.text.secondary};
  text-align: center;
  margin-bottom: ${props => props.theme.spacing['2xl']};
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const FilterContainer = styled(motion.div)`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
  margin-bottom: ${props => props.theme.spacing['2xl']};
  flex-wrap: wrap;
`;

const FilterButton = styled(motion.button)`
  background: ${props => props.active ? props.theme.colors.gradient.primary : 'transparent'};
  color: ${props => props.active ? 'white' : props.theme.colors.text.secondary};
  border: 1px solid ${props => props.active ? 'transparent' : 'rgba(99, 102, 241, 0.3)'};
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius.full};
  font-weight: 500;
  cursor: pointer;
  transition: all ${props => props.theme.transitions.normal};
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.xs};

  &:hover {
    border-color: ${props => props.theme.colors.primary};
    color: ${props => props.active ? 'white' : props.theme.colors.primary};
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: ${props => props.theme.spacing.xl};
  margin-top: ${props => props.theme.spacing.xl};
`;

const ProjectCard = styled(motion.div)`
  background: rgba(30, 41, 59, 0.5);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: ${props => props.theme.borderRadius.lg};
  overflow: hidden;
  transition: all ${props => props.theme.transitions.normal};
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
    border-color: ${props => props.theme.colors.primary};
    box-shadow: ${props => props.theme.shadows.glow};
  }
`;

const ProjectImage = styled.div`
  height: 200px;
  background: ${props => props.image ? `url(${props.image})` : props.theme.colors.gradient.primary};
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: white;
`;

const ProjectOverlay = styled(motion.div)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing.md};
  opacity: 0;
  transition: opacity ${props => props.theme.transitions.normal};

  ${ProjectCard}:hover & {
    opacity: 1;
  }
`;

const OverlayButton = styled(motion.button)`
  background: ${props => props.theme.colors.primary};
  color: white;
  border: none;
  padding: ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.md};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${props => props.theme.transitions.normal};

  &:hover {
    background: ${props => props.theme.colors.primaryDark};
    transform: scale(1.1);
  }
`;

const ProjectContent = styled.div`
  padding: ${props => props.theme.spacing.lg};
`;

const ProjectTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: 600;
  margin-bottom: ${props => props.theme.spacing.sm};
  color: ${props => props.theme.colors.text.primary};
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
  margin-bottom: ${props => props.theme.spacing.md};
`;

const TechTag = styled.span`
  background: rgba(99, 102, 241, 0.1);
  color: ${props => props.theme.colors.primary};
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: 500;
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.sm};
`;

const ProjectLink = styled.a`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.xs};
  color: ${props => props.theme.colors.text.secondary};
  text-decoration: none;
  font-size: ${props => props.theme.fontSizes.sm};
  transition: color ${props => props.theme.transitions.normal};

  &:hover {
    color: ${props => props.theme.colors.primary};
  }
`;

const Projects = () => {
  const [projectsRef, projectsInView] = useInView({ threshold: 0.2, triggerOnce: true });
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Web App', 'Mobile', 'API', 'UI/UX'];

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, and payment integration.',
      image: null,
      emoji: '🛒',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'JWT'],
      category: 'Web App',
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      image: null,
      emoji: '📋',
      technologies: ['Next.js', 'Socket.io', 'PostgreSQL', 'Prisma', 'Tailwind'],
      category: 'Web App',
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      id: 3,
      title: 'Weather Mobile App',
      description: 'A React Native weather application with location-based forecasts, interactive maps, and beautiful animations.',
      image: null,
      emoji: '🌤️',
      technologies: ['React Native', 'Expo', 'Weather API', 'Maps', 'Animations'],
      category: 'Mobile',
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      id: 4,
      title: 'REST API Service',
      description: 'A scalable REST API built with Express.js and MongoDB, featuring authentication, rate limiting, and comprehensive documentation.',
      image: null,
      emoji: '🔌',
      technologies: ['Express.js', 'MongoDB', 'JWT', 'Swagger', 'Docker'],
      category: 'API',
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description: 'A modern portfolio website with smooth animations, responsive design, and dynamic content management.',
      image: null,
      emoji: '💼',
      technologies: ['Next.js', 'Framer Motion', 'Styled Components', 'Vercel'],
      category: 'Web App',
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      id: 6,
      title: 'Design System',
      description: 'A comprehensive design system with reusable components, design tokens, and documentation for consistent UI development.',
      image: null,
      emoji: '🎨',
      technologies: ['Figma', 'Storybook', 'React', 'Design Tokens', 'Documentation'],
      category: 'UI/UX',
      github: 'https://github.com',
      demo: 'https://demo.com'
    }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <>
      <Head>
        <title>Projects - Portfolio</title>
        <meta name="description" content="Explore my latest projects and development work" />
      </Head>
      
      <ProjectsContainer>
        <ProjectsSection ref={projectsRef}>
          <ProjectsContent>
            <SectionTitle
              initial={{ opacity: 0, y: 20 }}
              animate={projectsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              My <span className="gradient-text">Projects</span>
            </SectionTitle>
            
            <SectionDescription
              initial={{ opacity: 0, y: 20 }}
              animate={projectsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Here are some of my recent projects that showcase my skills in 
              web development, mobile apps, and UI/UX design.
            </SectionDescription>

            <FilterContainer
              initial={{ opacity: 0, y: 20 }}
              animate={projectsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <FiFilter size={20} color="#6366f1" />
              {filters.map((filter) => (
                <FilterButton
                  key={filter}
                  active={activeFilter === filter}
                  onClick={() => setActiveFilter(filter)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {filter}
                </FilterButton>
              ))}
            </FilterContainer>

            <AnimatePresence mode="wait">
              <ProjectsGrid key={activeFilter}>
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <ProjectImage image={project.image}>
                      {!project.image && project.emoji}
                      <ProjectOverlay
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                      >
                        <OverlayButton
                          as="a"
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FiEye size={20} />
                        </OverlayButton>
                        <OverlayButton
                          as="a"
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FiGithub size={20} />
                        </OverlayButton>
                      </ProjectOverlay>
                    </ProjectImage>
                    
                    <ProjectContent>
                      <ProjectTitle>{project.title}</ProjectTitle>
                      <ProjectDescription>{project.description}</ProjectDescription>
                      
                      <ProjectTech>
                        {project.technologies.map((tech) => (
                          <TechTag key={tech}>{tech}</TechTag>
                        ))}
                      </ProjectTech>
                      
                      <ProjectLinks>
                        <ProjectLink href={project.github} target="_blank" rel="noopener noreferrer">
                          <FiGithub size={16} />
                          Code
                        </ProjectLink>
                        <ProjectLink href={project.demo} target="_blank" rel="noopener noreferrer">
                          <FiExternalLink size={16} />
                          Demo
                        </ProjectLink>
                      </ProjectLinks>
                    </ProjectContent>
                  </ProjectCard>
                ))}
              </ProjectsGrid>
            </AnimatePresence>
          </ProjectsContent>
        </ProjectsSection>
      </ProjectsContainer>
    </>
  );
};

export default Projects;