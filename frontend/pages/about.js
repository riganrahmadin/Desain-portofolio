import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiUser, FiCode, FiTrendingUp, FiAward } from 'react-icons/fi';
import Head from 'next/head';

const AboutContainer = styled.div`
  min-height: 100vh;
  padding-top: 70px;
`;

const AboutSection = styled.section`
  padding: ${props => props.theme.spacing['3xl']} 0;
`;

const AboutContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.md};
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${props => props.theme.spacing['2xl']};
  align-items: center;

  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${props => props.theme.spacing.xl};
  }
`;

const AboutText = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.lg};
`;

const SectionTitle = styled(motion.h1)`
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: 700;
  margin-bottom: ${props => props.theme.spacing.md};
  
  .gradient-text {
    background: ${props => props.theme.colors.gradient.primary};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const AboutDescription = styled(motion.p)`
  font-size: ${props => props.theme.fontSizes.lg};
  color: ${props => props.theme.colors.text.secondary};
  line-height: 1.8;
  margin-bottom: ${props => props.theme.spacing.md};
`;

const SkillsSection = styled.section`
  padding: ${props => props.theme.spacing['3xl']} 0;
  background: ${props => props.theme.colors.surface};
`;

const SkillsContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.md};
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${props => props.theme.spacing.xl};
  margin-top: ${props => props.theme.spacing.xl};
`;

const SkillCard = styled(motion.div)`
  background: rgba(30, 41, 59, 0.5);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.theme.spacing.xl};
  text-align: center;
  transition: all ${props => props.theme.transitions.normal};

  &:hover {
    transform: translateY(-5px);
    border-color: ${props => props.theme.colors.primary};
    box-shadow: ${props => props.theme.shadows.glow};
  }
`;

const SkillIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  background: ${props => props.theme.colors.gradient.primary};
  border-radius: ${props => props.theme.borderRadius.full};
  margin: 0 auto ${props => props.theme.spacing.md};
  color: white;
`;

const SkillTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: 600;
  margin-bottom: ${props => props.theme.spacing.sm};
  color: ${props => props.theme.colors.text.primary};
`;

const SkillDescription = styled.p`
  color: ${props => props.theme.colors.text.secondary};
  line-height: 1.6;
  margin-bottom: ${props => props.theme.spacing.md};
`;

const SkillsList = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.spacing.xs};
  justify-content: center;
`;

const SkillTag = styled.li`
  background: rgba(99, 102, 241, 0.1);
  color: ${props => props.theme.colors.primary};
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: 500;
`;

const StatsSection = styled.section`
  padding: ${props => props.theme.spacing['2xl']} 0;
`;

const StatsGrid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.md};
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${props => props.theme.spacing.xl};
`;

const StatCard = styled(motion.div)`
  text-align: center;
  padding: ${props => props.theme.spacing.lg};
`;

const StatNumber = styled.h3`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: 700;
  background: ${props => props.theme.colors.gradient.primary};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const StatLabel = styled.p`
  color: ${props => props.theme.colors.text.secondary};
  font-weight: 500;
`;

const About = () => {
  const [aboutRef, aboutInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [skillsRef, skillsInView] = useInView({ threshold: 0.2, triggerOnce: true });
  const [statsRef, statsInView] = useInView({ threshold: 0.3, triggerOnce: true });

  const skills = [
    {
      icon: FiCode,
      title: 'Frontend Development',
      description: 'Creating responsive and interactive user interfaces',
      technologies: ['React', 'Next.js', 'TypeScript', 'Styled Components', 'Framer Motion']
    },
    {
      icon: FiTrendingUp,
      title: 'Backend Development',
      description: 'Building scalable server-side applications and APIs',
      technologies: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'REST APIs']
    },
    {
      icon: FiUser,
      title: 'UI/UX Design',
      description: 'Designing user-centered digital experiences',
      technologies: ['Figma', 'Adobe XD', 'Prototyping', 'User Research', 'Wireframing']
    },
    {
      icon: FiAward,
      title: 'DevOps & Tools',
      description: 'Streamlining development and deployment processes',
      technologies: ['Git', 'Docker', 'AWS', 'Vercel', 'CI/CD']
    }
  ];

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '3+', label: 'Years Experience' },
    { number: '20+', label: 'Technologies' },
    { number: '100%', label: 'Client Satisfaction' }
  ];

  return (
    <>
      <Head>
        <title>About - Portfolio</title>
        <meta name="description" content="Learn more about my skills, experience, and passion for web development" />
      </Head>
      
      <AboutContainer>
        <AboutSection ref={aboutRef}>
          <AboutContent>
            <AboutText>
              <SectionTitle
                initial={{ opacity: 0, y: 20 }}
                animate={aboutInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                About <span className="gradient-text">Me</span>
              </SectionTitle>
              
              <AboutDescription
                initial={{ opacity: 0, y: 20 }}
                animate={aboutInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                I'm a passionate full-stack developer with a love for creating 
                beautiful, functional, and user-friendly web applications. With 
                expertise in modern technologies like Next.js, React, and Node.js, 
                I bring ideas to life through clean code and innovative solutions.
              </AboutDescription>
              
              <AboutDescription
                initial={{ opacity: 0, y: 20 }}
                animate={aboutInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                My journey in web development started with curiosity and has evolved 
                into a career driven by continuous learning and the desire to solve 
                complex problems. I believe in writing maintainable code, following 
                best practices, and creating exceptional user experiences.
              </AboutDescription>
              
              <AboutDescription
                initial={{ opacity: 0, y: 20 }}
                animate={aboutInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                When I'm not coding, you can find me exploring new technologies, 
                contributing to open-source projects, or sharing knowledge with 
                the developer community.
              </AboutDescription>
            </AboutText>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={aboutInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {/* Placeholder for profile image or illustration */}
              <div style={{
                width: '100%',
                height: '400px',
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                color: '#6366f1'
              }}>
                👨‍💻
              </div>
            </motion.div>
          </AboutContent>
        </AboutSection>

        <SkillsSection ref={skillsRef}>
          <SkillsContainer>
            <SectionTitle
              initial={{ opacity: 0, y: 20 }}
              animate={skillsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              style={{ textAlign: 'center', marginBottom: '2rem' }}
            >
              My <span className="gradient-text">Skills</span>
            </SectionTitle>
            
            <SkillsGrid>
              {skills.map((skill, index) => (
                <SkillCard
                  key={skill.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={skillsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <SkillIcon>
                    <skill.icon size={24} />
                  </SkillIcon>
                  <SkillTitle>{skill.title}</SkillTitle>
                  <SkillDescription>{skill.description}</SkillDescription>
                  <SkillsList>
                    {skill.technologies.map((tech) => (
                      <SkillTag key={tech}>{tech}</SkillTag>
                    ))}
                  </SkillsList>
                </SkillCard>
              ))}
            </SkillsGrid>
          </SkillsContainer>
        </SkillsSection>

        <StatsSection ref={statsRef}>
          <StatsGrid>
            {stats.map((stat, index) => (
              <StatCard
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <StatNumber>{stat.number}</StatNumber>
                <StatLabel>{stat.label}</StatLabel>
              </StatCard>
            ))}
          </StatsGrid>
        </StatsSection>
      </AboutContainer>
    </>
  );
};

export default About;