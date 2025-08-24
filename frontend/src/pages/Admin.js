import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiLock, 
  FiArrowRight, 
  FiBriefcase, 
  FiBarChart, 
  FiUsers, 
  FiMail, 
  FiPlus, 
  FiEye, 
  FiEdit, 
  FiTrash2 
} from 'react-icons/fi';
import AnimatedButton from '../components/AnimatedButton';
import LoadingSpinner from '../components/LoadingSpinner';
import ScrollReveal from '../components/ScrollReveal';

const AdminContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  padding: ${props => props.theme.spacing.lg};
`;

const AdminContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const HeroSection = styled.section`
  text-align: center;
  margin-bottom: ${props => props.theme.spacing.xxl};
  padding: ${props => props.theme.spacing.xxl} 0;
`;

const Title = styled(motion.h1)`
  font-size: ${props => props.theme.fontSizes.xxxl};
  font-weight: 700;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${props => props.theme.spacing.lg};
  background: ${props => props.theme.colors.gradient.primary};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled(motion.p)`
  font-size: ${props => props.theme.fontSizes.lg};
  color: ${props => props.theme.colors.text.secondary};
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${props => props.theme.spacing.lg};
  margin-bottom: ${props => props.theme.spacing.xxl};
`;

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

const StatCard = styled(motion.div)`
  background: rgba(30, 41, 59, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.theme.spacing.lg};
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
  transition: all ${props => props.theme.transitions.medium};

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${props => props.theme.shadows.lg};
  }
`;

const StatIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: ${props => props.theme.borderRadius.full};
  background: ${props => props.color || props.theme.colors.gradient.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: ${props => props.theme.fontSizes.xl};
  flex-shrink: 0;
`;

const StatContent = styled.div`
  flex: 1;
`;

const StatNumber = styled.h3`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: 700;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const StatLabel = styled.p`
  color: ${props => props.theme.colors.text.secondary};
  font-size: ${props => props.theme.fontSizes.sm};
`;

const TabsContainer = styled.div`
  margin-bottom: ${props => props.theme.spacing.xl};
`;

const TabsList = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.sm};
  margin-bottom: ${props => props.theme.spacing.lg};
  border-bottom: 1px solid rgba(99, 102, 241, 0.2);
`;

const Tab = styled(motion.button)`
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  background: transparent;
  border: none;
  color: ${props => props.active ? props.theme.colors.primary : props.theme.colors.text.secondary};
  font-weight: ${props => props.active ? '600' : '400'};
  border-bottom: 2px solid ${props => props.active ? props.theme.colors.primary : 'transparent'};
  cursor: pointer;
  transition: all ${props => props.theme.transitions.fast};
  font-size: ${props => props.theme.fontSizes.md};

  &:hover {
    color: ${props => props.theme.colors.primary};
  }
`;

const TabContent = styled(motion.div)`
  background: rgba(30, 41, 59, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.theme.spacing.xl};
  overflow: hidden;
`;

const TableHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const TableTitle = styled.h3`
  color: ${props => props.theme.colors.text.primary};
  font-weight: 600;
  font-size: ${props => props.theme.fontSizes.lg};
`;

const Table = styled.div`
  overflow-x: auto;
`;

const TableRow = styled(motion.div)`
  display: grid;
  grid-template-columns: ${props => props.columns || '1fr 1fr 1fr auto'};
  gap: ${props => props.theme.spacing.md};
  padding: ${props => props.theme.spacing.md};
  border-bottom: 1px solid rgba(99, 102, 241, 0.1);
  align-items: center;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: rgba(99, 102, 241, 0.05);
  }
`;

const TableCell = styled.div`
  color: ${props => props.header ? props.theme.colors.text.primary : props.theme.colors.text.secondary};
  font-weight: ${props => props.header ? '600' : '400'};
  font-size: ${props => props.theme.fontSizes.sm};
`;

const ActionButtons = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.xs};
  justify-content: flex-end;
`;

const ActionButton = styled(motion.button)`
  width: 32px;
  height: 32px;
  border-radius: ${props => props.theme.borderRadius.md};
  border: none;
  background: ${props => props.variant === 'danger' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(99, 102, 241, 0.1)'};
  color: ${props => props.variant === 'danger' ? '#ef4444' : props.theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.variant === 'danger' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(99, 102, 241, 0.2)'};
    color: white;
    transform: scale(1.1);
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: ${props => props.theme.spacing.xxl};
  color: ${props => props.theme.colors.text.secondary};
`;

const Admin = () => {
  const [activeTab, setActiveTab] = useState('projects');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
    projects: [],
    skills: [],
    experiences: [],
    contacts: []
  });

  const stats = [
    {
      icon: FiBriefcase,
      number: '12',
      label: 'Projects',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      icon: FiBarChart,
      number: '25',
      label: 'Skills',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      icon: FiUsers,
      number: '8',
      label: 'Experiences',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      icon: FiMail,
      number: '45',
      label: 'Messages',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    }
  ];

  const tabs = [
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'contacts', label: 'Messages' }
  ];

  // Mock data
  const mockData = {
    projects: [
      { id: 1, title: 'E-Commerce Platform', status: 'Published', created: '2024-01-15' },
      { id: 2, title: 'Task Management App', status: 'Draft', created: '2024-01-10' },
      { id: 3, title: 'Weather Mobile App', status: 'Published', created: '2024-01-05' }
    ],
    skills: [
      { id: 1, name: 'React', category: 'Frontend', level: 'Expert' },
      { id: 2, name: 'Node.js', category: 'Backend', level: 'Advanced' },
      { id: 3, name: 'TypeScript', category: 'Language', level: 'Advanced' }
    ],
    experiences: [
      { id: 1, company: 'Tech Corp', position: 'Senior Developer', duration: '2022-Present' },
      { id: 2, company: 'StartupXYZ', position: 'Full Stack Developer', duration: '2020-2022' },
      { id: 3, company: 'WebAgency', position: 'Frontend Developer', duration: '2018-2020' }
    ],
    contacts: [
      { id: 1, name: 'John Doe', email: 'john@example.com', subject: 'Project Inquiry' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com', subject: 'Collaboration' },
      { id: 3, name: 'Mike Johnson', email: 'mike@example.com', subject: 'Job Opportunity' }
    ]
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setData(mockData);
      setLoading(false);
    }, 1000);
  }, []);

  const handleEdit = (id, type) => {
    console.log(`Edit ${type} with id:`, id);
  };

  const handleDelete = (id, type) => {
    console.log(`Delete ${type} with id:`, id);
  };

  const handleView = (id, type) => {
    console.log(`View ${type} with id:`, id);
  };

  const renderTableContent = () => {
    const currentData = data[activeTab] || [];
    
    if (currentData.length === 0) {
      return (
        <EmptyState>
          <p>No {activeTab} found. Create your first one!</p>
        </EmptyState>
      );
    }

    const getColumns = () => {
      switch (activeTab) {
        case 'projects':
          return '2fr 1fr 1fr auto';
        case 'skills':
          return '1fr 1fr 1fr auto';
        case 'experiences':
          return '1fr 1fr 1fr auto';
        case 'contacts':
          return '1fr 1fr 2fr auto';
        default:
          return '1fr 1fr 1fr auto';
      }
    };

    const getHeaders = () => {
      switch (activeTab) {
        case 'projects':
          return ['Title', 'Status', 'Created', 'Actions'];
        case 'skills':
          return ['Name', 'Category', 'Level', 'Actions'];
        case 'experiences':
          return ['Company', 'Position', 'Duration', 'Actions'];
        case 'contacts':
          return ['Name', 'Email', 'Subject', 'Actions'];
        default:
          return ['Name', 'Type', 'Date', 'Actions'];
      }
    };

    const getCellData = (item) => {
      switch (activeTab) {
        case 'projects':
          return [item.title, item.status, item.created];
        case 'skills':
          return [item.name, item.category, item.level];
        case 'experiences':
          return [item.company, item.position, item.duration];
        case 'contacts':
          return [item.name, item.email, item.subject];
        default:
          return [item.name || item.title, item.type || item.category, item.date || item.created];
      }
    };

    return (
      <Table>
        <TableRow columns={getColumns()}>
          {getHeaders().map((header, index) => (
            <TableCell key={index} header>
              {header}
            </TableCell>
          ))}
        </TableRow>
        
        {currentData.map((item, index) => (
          <TableRow
            key={item.id}
            columns={getColumns()}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {getCellData(item).map((cell, cellIndex) => (
              <TableCell key={cellIndex}>{cell}</TableCell>
            ))}
            
            <ActionButtons>
              <ActionButton
                onClick={() => handleView(item.id, activeTab)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiEye size={14} />
              </ActionButton>
              
              <ActionButton
                onClick={() => handleEdit(item.id, activeTab)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiEdit size={14} />
              </ActionButton>
              
              <ActionButton
                onClick={() => handleDelete(item.id, activeTab)}
                color="#ef4444"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FiTrash2 size={14} />
              </ActionButton>
            </ActionButtons>
          </TableRow>
        ))}
      </Table>
    );
  };

  if (loading) {
    return (
      <AdminContainer>
        <LoadingSpinner text="Loading admin dashboard..." />
      </AdminContainer>
    );
  }

  return (
    <AdminContainer>
      <AdminContent>
        <HeroSection>
          <ScrollReveal direction="up">
            <Title
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              Admin Dashboard
            </Title>
          </ScrollReveal>
          
          <ScrollReveal direction="up" delay={0.2}>
            <Subtitle
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
            >
              Manage your portfolio content, projects, and messages from one place.
            </Subtitle>
          </ScrollReveal>
        </HeroSection>

        <StatsGrid>
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <ScrollReveal key={index} direction="up" delay={index * 0.1}>
                <StatCard
                  variants={scaleIn}
                  initial="hidden"
                  animate="visible"
                  whileHover={{ y: -5 }}
                >
                  <StatIcon color={stat.color}>
                    <IconComponent />
                  </StatIcon>
                  <StatContent>
                    <StatNumber>{stat.number}</StatNumber>
                    <StatLabel>{stat.label}</StatLabel>
                  </StatContent>
                </StatCard>
              </ScrollReveal>
            );
          })}
        </StatsGrid>

        <ScrollReveal direction="up">
          <TabsContainer>
            <TabsList>
              {tabs.map(tab => (
                <Tab
                  key={tab.id}
                  active={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                >
                  {tab.label}
                </Tab>
              ))}
            </TabsList>
            
            <AnimatePresence mode="wait">
              <TabContent
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <TableHeader>
                  <TableTitle>
                    {tabs.find(tab => tab.id === activeTab)?.label}
                  </TableTitle>
                  
                  <AnimatedButton
                    variant="primary"
                    size="sm"
                    onClick={() => console.log(`Add new ${activeTab}`)}
                  >
                    <FiPlus size={16} />
                    Add New
                  </AnimatedButton>
                </TableHeader>
                
                {renderTableContent()}
              </TabContent>
            </AnimatePresence>
          </TabsContainer>
        </ScrollReveal>
      </AdminContent>
    </AdminContainer>
  );
};

export default Admin;