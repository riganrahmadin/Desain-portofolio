import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import ScrollReveal from '../components/ScrollReveal';
import AnimatedButton from '../components/AnimatedButton';
import ParallaxSection from '../components/ParallaxSection';
import { useStaggerAnimation, fadeInUp, scaleIn } from '../hooks/useAnimations';

const AboutContainer = styled.div`
  min-height: 100vh;
  padding-top: 100px;
  background: ${props => props.theme.colors.background.primary};
`;

const AboutContent = styled.div`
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
  margin: 0 auto ${props => props.theme.spacing.xl};
  line-height: 1.6;
`;

const StatsSection = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${props => props.theme.spacing.lg};
  margin-bottom: ${props => props.theme.spacing.xxl};
`;

const StatCard = styled(motion.div)`
  background: ${props => props.theme.colors.background.secondary};
  padding: ${props => props.theme.spacing.xl};
  border-radius: ${props => props.theme.borderRadius.lg};
  text-align: center;
  border: 1px solid ${props => props.theme.colors.border};
`;

const StatNumber = styled.h3`
  font-size: ${props => props.theme.fontSizes.xxl};
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const StatLabel = styled.p`
  color: ${props => props.theme.colors.text.secondary};
  font-size: ${props => props.theme.fontSizes.md};
`;

const SkillsSection = styled.section`
  margin-bottom: ${props => props.theme.spacing.xxl};
`;

const SectionTitle = styled(motion.h2)`
  font-size: ${props => props.theme.fontSizes.xxl};
  font-weight: 600;
  text-align: center;
  margin-bottom: ${props => props.theme.spacing.xl};
  color: ${props => props.theme.colors.text.primary};
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${props => props.theme.spacing.lg};
`;

const SkillCategory = styled(motion.div)`
  background: ${props => props.theme.colors.background.secondary};
  padding: ${props => props.theme.spacing.xl};
  border-radius: ${props => props.theme.borderRadius.lg};
  border: 1px solid ${props => props.theme.colors.border};
`;

const CategoryTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: 600;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${props => props.theme.spacing.md};
`;

const SkillsList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.spacing.sm};
`;

const SkillTag = styled(motion.span)`
  background: rgba(99, 102, 241, 0.1);
  color: ${props => props.theme.colors.primary};
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.full};
  font-size: ${props => props.theme.fontSizes.sm};
  border: 1px solid rgba(99, 102, 241, 0.2);
`;

const ContactSection = styled.section`
  text-align: center;
  background: ${props => props.theme.colors.background.secondary};
  padding: ${props => props.theme.spacing.xxl};
  border-radius: ${props => props.theme.borderRadius.lg};
  border: 1px solid ${props => props.theme.colors.border};
`;

const ContactTitle = styled(motion.h2)`
  font-size: ${props => props.theme.fontSizes.xxl};
  font-weight: 600;
  margin-bottom: ${props => props.theme.spacing.md};
  color: ${props => props.theme.colors.text.primary};
`;

const ContactText = styled(motion.p)`
  color: ${props => props.theme.colors.text.secondary};
  margin-bottom: ${props => props.theme.spacing.xl};
  font-size: ${props => props.theme.fontSizes.lg};
`;

const ContactButtons = styled(motion.div)`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  justify-content: center;
  flex-wrap: wrap;
`;

const About = () => {
  const { ref: statsRef, controls: statsControls } = useStaggerAnimation();
  const { ref: skillsRef, controls: skillsControls } = useStaggerAnimation();

  const stats = [
    { number: '3+', label: 'Years Experience' },
    { number: '50+', label: 'Projects Completed' },
    { number: '20+', label: 'Happy Clients' },
    { number: '100%', label: 'Success Rate' }
  ];

  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Sass', 'Tailwind CSS']
    },
    {
      title: 'Backend Development',
      skills: ['Node.js', 'Express.js', 'Python', 'Django', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL']
    },
    {
      title: 'Tools & Technologies',
      skills: ['Git', 'Docker', 'AWS', 'Vercel', 'Figma', 'Webpack', 'Jest', 'Cypress']
    }
  ];

  return (
    <AboutContainer>
      <AboutContent>
        <HeroSection>
          <ScrollReveal direction="up">
            <Title
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              About Me
            </Title>
          </ScrollReveal>
          
          <ScrollReveal direction="up" delay={0.2}>
            <Subtitle
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              I'm a passionate full-stack developer with a love for creating 
              beautiful, functional, and user-centered digital experiences.
            </Subtitle>
          </ScrollReveal>
        </HeroSection>

        <ParallaxSection speed={0.5}>
          <StatsSection ref={statsRef}>
            {stats.map((stat, index) => (
              <ScrollReveal key={index} direction="up" delay={index * 0.1}>
                <StatCard
                  variants={scaleIn}
                  initial="hidden"
                  animate={statsControls}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <StatNumber>{stat.number}</StatNumber>
                  <StatLabel>{stat.label}</StatLabel>
                </StatCard>
              </ScrollReveal>
            ))}
          </StatsSection>
        </ParallaxSection>

        <SkillsSection ref={skillsRef}>
          <ScrollReveal direction="up">
            <SectionTitle
              variants={fadeInUp}
              initial="hidden"
              animate={skillsControls}
            >
              Skills & Technologies
            </SectionTitle>
          </ScrollReveal>
          
          <SkillsGrid>
            {skillCategories.map((category, index) => (
              <ScrollReveal key={index} direction="up" delay={index * 0.2}>
                <SkillCategory
                  variants={fadeInUp}
                  initial="hidden"
                  animate={skillsControls}
                  whileHover={{ y: -5 }}
                >
                  <CategoryTitle>{category.title}</CategoryTitle>
                  <SkillsList>
                    {category.skills.map((skill, skillIndex) => (
                      <SkillTag
                        key={skillIndex}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {skill}
                      </SkillTag>
                    ))}
                  </SkillsList>
                </SkillCategory>
              </ScrollReveal>
            ))}
          </SkillsGrid>
        </SkillsSection>

        <ScrollReveal direction="up">
          <ContactSection>
            <ContactTitle
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
            >
              Let's Work Together
            </ContactTitle>
            
            <ContactText
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
            >
              Ready to bring your ideas to life? Let's discuss your next project.
            </ContactText>
            
            <ContactButtons
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
            >
              <AnimatedButton
                variant="primary"
                size="lg"
                onClick={() => window.open('/contact', '_self')}
              >
                <FiMail size={20} />
                Get In Touch
              </AnimatedButton>
              
              <AnimatedButton
                variant="secondary"
                size="lg"
                onClick={() => window.open('#', '_blank')}
              >
                <FiDownload size={20} />
                Download CV
              </AnimatedButton>
              
              <AnimatedButton
                variant="ghost"
                size="lg"
                onClick={() => window.open('https://github.com', '_blank')}
              >
                <FiGithub size={20} />
                GitHub
              </AnimatedButton>
              
              <AnimatedButton
                variant="ghost"
                size="lg"
                onClick={() => window.open('https://linkedin.com', '_blank')}
              >
                <FiLinkedin size={20} />
                LinkedIn
              </AnimatedButton>
            </ContactButtons>
          </ContactSection>
        </ScrollReveal>
      </AboutContent>
    </AboutContainer>
  );
};

export default About;