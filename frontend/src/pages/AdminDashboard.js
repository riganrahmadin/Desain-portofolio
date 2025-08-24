import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FiHome, 
  FiUser, 
  FiBriefcase, 
  FiMail, 
  FiLogOut,
  FiPlus,
  FiEdit,
  FiTrash2,
  FiBarChart
} from 'react-icons/fi';
import AnimatedButton from '../components/AnimatedButton';

const DashboardContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  display: flex;
`;

const Sidebar = styled(motion.div)`
  width: 280px;
  background: rgba(30, 41, 59, 0.8);
  backdrop-filter: blur(10px);
  border-right: 1px solid rgba(99, 102, 241, 0.2);
  padding: ${props => props.theme.spacing.xl};
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.lg};
`;

const Logo = styled.div`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
  text-align: center;
  margin-bottom: ${props => props.theme.spacing.xl};
  padding-bottom: ${props => props.theme.spacing.lg};
  border-bottom: 1px solid rgba(99, 102, 241, 0.2);
`;

const NavItem = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius.md};
  color: ${props => props.active ? props.theme.colors.primary : props.theme.colors.text.secondary};
  background: ${props => props.active ? 'rgba(99, 102, 241, 0.1)' : 'transparent'};
  cursor: pointer;
  transition: all ${props => props.theme.transitions.fast};

  &:hover {
    color: ${props => props.theme.colors.primary};
    background: rgba(99, 102, 241, 0.1);
  }
`;

const MainContent = styled.div`
  flex: 1;
  padding: ${props => props.theme.spacing.xl};
  overflow-y: auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: between;
  align-items: center;
  margin-bottom: ${props => props.theme.spacing.xl};
  padding-bottom: ${props => props.theme.spacing.lg};
  border-bottom: 1px solid rgba(99, 102, 241, 0.2);
`;

const Title = styled.h1`
  color: ${props => props.theme.colors.text.primary};
  font-size: ${props => props.theme.fontSizes.xxl};
  font-weight: 700;
  flex: 1;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
  color: ${props => props.theme.colors.text.secondary};
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${props => props.theme.spacing.lg};
  margin-bottom: ${props => props.theme.spacing.xl};
`;

const StatCard = styled(motion.div)`
  background: rgba(30, 41, 59, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.theme.spacing.lg};
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
`;

const StatIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: ${props => props.theme.borderRadius.full};
  background: rgba(99, 102, 241, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.theme.colors.primary};
`;

const StatInfo = styled.div`
  flex: 1;
`;

const StatValue = styled.div`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: 700;
  color: ${props => props.theme.colors.text.primary};
`;

const StatLabel = styled.div`
  color: ${props => props.theme.colors.text.secondary};
  font-size: ${props => props.theme.fontSizes.sm};
`;

const ContentSection = styled(motion.div)`
  background: rgba(30, 41, 59, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.theme.spacing.xl};
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const SectionTitle = styled.h2`
  color: ${props => props.theme.colors.text.primary};
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: 600;
`;

const LogoutButton = styled(motion.div)`
  margin-top: auto;
  padding: ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius.md};
  color: ${props => props.theme.colors.error};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  transition: all ${props => props.theme.transitions.fast};

  &:hover {
    background: rgba(239, 68, 68, 0.1);
  }
`;

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('adminToken');
    const userData = localStorage.getItem('adminUser');
    
    if (!token || token !== 'admin-authenticated') {
      navigate('/admin/login');
      return;
    }

    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin/login');
  };

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: FiHome },
    { id: 'projects', label: 'Projects', icon: FiBriefcase },
    { id: 'skills', label: 'Skills', icon: FiUser },
    { id: 'experience', label: 'Experience', icon: FiBarChart },
    { id: 'messages', label: 'Messages', icon: FiMail }
  ];

  const stats = [
    { label: 'Total Projects', value: '12', icon: FiBriefcase },
    { label: 'Skills', value: '8', icon: FiUser },
    { label: 'Experience', value: '3', icon: FiBarChart },
    { label: 'Messages', value: '24', icon: FiMail }
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div>
            <StatsGrid>
              {stats.map((stat, index) => (
                <StatCard
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <StatIcon>
                    <stat.icon size={24} />
                  </StatIcon>
                  <StatInfo>
                    <StatValue>{stat.value}</StatValue>
                    <StatLabel>{stat.label}</StatLabel>
                  </StatInfo>
                </StatCard>
              ))}
            </StatsGrid>
            
            <ContentSection
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <SectionTitle>Recent Activity</SectionTitle>
              <p style={{ color: '#94a3b8', marginTop: '1rem' }}>
                Welcome to your admin dashboard! Here you can manage your portfolio content.
              </p>
            </ContentSection>
          </div>
        );
      
      case 'projects':
        return (
          <ContentSection
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <SectionHeader>
              <SectionTitle>Manage Projects</SectionTitle>
              <AnimatedButton variant="primary" size="sm">
                <FiPlus size={16} style={{ marginRight: '0.5rem' }} />
                Add Project
              </AnimatedButton>
            </SectionHeader>
            <p style={{ color: '#94a3b8' }}>
              Here you can add, edit, and delete your portfolio projects.
            </p>
          </ContentSection>
        );
      
      case 'skills':
        return (
          <ContentSection
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <SectionHeader>
              <SectionTitle>Manage Skills</SectionTitle>
              <AnimatedButton variant="primary" size="sm">
                <FiPlus size={16} style={{ marginRight: '0.5rem' }} />
                Add Skill
              </AnimatedButton>
            </SectionHeader>
            <p style={{ color: '#94a3b8' }}>
              Here you can manage your technical skills and expertise.
            </p>
          </ContentSection>
        );
      
      case 'experience':
        return (
          <ContentSection
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <SectionHeader>
              <SectionTitle>Manage Experience</SectionTitle>
              <AnimatedButton variant="primary" size="sm">
                <FiPlus size={16} style={{ marginRight: '0.5rem' }} />
                Add Experience
              </AnimatedButton>
            </SectionHeader>
            <p style={{ color: '#94a3b8' }}>
              Here you can add and edit your work experience.
            </p>
          </ContentSection>
        );
      
      case 'messages':
        return (
          <ContentSection
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <SectionHeader>
              <SectionTitle>Contact Messages</SectionTitle>
            </SectionHeader>
            <p style={{ color: '#94a3b8' }}>
              Here you can view and respond to contact form submissions.
            </p>
          </ContentSection>
        );
      
      default:
        return null;
    }
  };

  if (!user) {
    return null; // Loading or redirecting
  }

  return (
    <DashboardContainer>
      <Sidebar
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Logo>Admin Panel</Logo>
        
        <div>
          {menuItems.map((item) => (
            <NavItem
              key={item.id}
              active={activeSection === item.id}
              onClick={() => setActiveSection(item.id)}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <item.icon size={18} />
              {item.label}
            </NavItem>
          ))}
        </div>

        <LogoutButton
          onClick={handleLogout}
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.95 }}
        >
          <FiLogOut size={18} />
          Logout
        </LogoutButton>
      </Sidebar>

      <MainContent>
        <Header>
          <Title>
            {menuItems.find(item => item.id === activeSection)?.label || 'Dashboard'}
          </Title>
          <UserInfo>
            <FiUser size={18} />
            Welcome, {user.username}
          </UserInfo>
        </Header>

        {renderContent()}
      </MainContent>
    </DashboardContainer>
  );
};

export default AdminDashboard;