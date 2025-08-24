import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiEdit, FiTrash2, FiSave, FiX, FiEye, FiUser, FiCode, FiBriefcase } from 'react-icons/fi';
import Head from 'next/head';

const AdminContainer = styled.div`
  min-height: 100vh;
  padding-top: 70px;
  background: ${props => props.theme.colors.background};
`;

const AdminHeader = styled.div`
  background: rgba(30, 41, 59, 0.5);
  border-bottom: 1px solid rgba(99, 102, 241, 0.2);
  padding: ${props => props.theme.spacing.xl} 0;
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.md};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const AdminTitle = styled.h1`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: 700;
  
  .gradient-text {
    background: ${props => props.theme.colors.gradient.primary};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const AdminContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${props => props.theme.spacing.xl} ${props => props.theme.spacing.md};
`;

const TabContainer = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  margin-bottom: ${props => props.theme.spacing.xl};
  border-bottom: 1px solid rgba(99, 102, 241, 0.2);
`;

const Tab = styled(motion.button)`
  background: none;
  border: none;
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  color: ${props => props.active ? props.theme.colors.primary : props.theme.colors.text.secondary};
  font-weight: ${props => props.active ? '600' : '400'};
  cursor: pointer;
  border-bottom: 2px solid ${props => props.active ? props.theme.colors.primary : 'transparent'};
  transition: all ${props => props.theme.transitions.normal};
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};

  &:hover {
    color: ${props => props.theme.colors.primary};
  }
`;

const ActionBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${props => props.theme.spacing.xl};
`;

const AddButton = styled(motion.button)`
  background: ${props => props.theme.colors.gradient.primary};
  color: white;
  border: none;
  border-radius: ${props => props.theme.borderRadius.md};
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  transition: all ${props => props.theme.transitions.normal};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.glow};
  }
`;

const ItemsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${props => props.theme.spacing.lg};
`;

const ItemCard = styled(motion.div)`
  background: rgba(30, 41, 59, 0.5);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.theme.spacing.lg};
  transition: all ${props => props.theme.transitions.normal};

  &:hover {
    border-color: ${props => props.theme.colors.primary};
    transform: translateY(-2px);
  }
`;

const ItemHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: ${props => props.theme.spacing.md};
`;

const ItemTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: 600;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const ItemActions = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.sm};
`;

const ActionButton = styled(motion.button)`
  background: ${props => props.variant === 'danger' ? '#ef4444' : 'rgba(99, 102, 241, 0.1)'};
  color: ${props => props.variant === 'danger' ? 'white' : props.theme.colors.primary};
  border: 1px solid ${props => props.variant === 'danger' ? '#ef4444' : 'rgba(99, 102, 241, 0.3)'};
  border-radius: ${props => props.theme.borderRadius.md};
  padding: ${props => props.theme.spacing.sm};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${props => props.theme.transitions.normal};

  &:hover {
    transform: scale(1.1);
  }
`;

const ItemDescription = styled.p`
  color: ${props => props.theme.colors.text.secondary};
  line-height: 1.6;
  margin-bottom: ${props => props.theme.spacing.md};
`;

const ItemTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.spacing.xs};
`;

const Tag = styled.span`
  background: rgba(99, 102, 241, 0.1);
  color: ${props => props.theme.colors.primary};
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.md};
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: 500;
`;

const Modal = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: ${props => props.theme.spacing.md};
`;

const ModalContent = styled(motion.div)`
  background: ${props => props.theme.colors.surface};
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.theme.spacing.xl};
  max-width: 500px;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const ModalTitle = styled.h2`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: 600;
  color: ${props => props.theme.colors.text.primary};
`;

const CloseButton = styled(motion.button)`
  background: none;
  border: none;
  color: ${props => props.theme.colors.text.secondary};
  cursor: pointer;
  padding: ${props => props.theme.spacing.sm};
  border-radius: ${props => props.theme.borderRadius.md};

  &:hover {
    background: rgba(99, 102, 241, 0.1);
    color: ${props => props.theme.colors.primary};
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.sm};
`;

const FormLabel = styled.label`
  font-weight: 500;
  color: ${props => props.theme.colors.text.primary};
`;

const FormInput = styled.input`
  background: rgba(15, 23, 42, 0.5);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: ${props => props.theme.borderRadius.md};
  padding: ${props => props.theme.spacing.md};
  color: ${props => props.theme.colors.text.primary};
  font-size: ${props => props.theme.fontSizes.base};
  transition: all ${props => props.theme.transitions.normal};

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }
`;

const FormTextarea = styled.textarea`
  background: rgba(15, 23, 42, 0.5);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: ${props => props.theme.borderRadius.md};
  padding: ${props => props.theme.spacing.md};
  color: ${props => props.theme.colors.text.primary};
  font-size: ${props => props.theme.fontSizes.base};
  min-height: 100px;
  resize: vertical;
  font-family: inherit;
  transition: all ${props => props.theme.transitions.normal};

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }
`;

const FormActions = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  justify-content: flex-end;
  margin-top: ${props => props.theme.spacing.lg};
`;

const Button = styled(motion.button)`
  background: ${props => props.variant === 'primary' ? props.theme.colors.gradient.primary : 'transparent'};
  color: ${props => props.variant === 'primary' ? 'white' : props.theme.colors.text.secondary};
  border: 1px solid ${props => props.variant === 'primary' ? 'transparent' : 'rgba(99, 102, 241, 0.3)'};
  border-radius: ${props => props.theme.borderRadius.md};
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  font-weight: 500;
  cursor: pointer;
  transition: all ${props => props.theme.transitions.normal};

  &:hover {
    transform: translateY(-1px);
  }
`;

const Admin = () => {
  const [activeTab, setActiveTab] = useState('projects');
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});

  // Mock data
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React and Node.js',
      technologies: ['React', 'Node.js', 'MongoDB'],
      github: 'https://github.com',
      demo: 'https://demo.com'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application',
      technologies: ['Next.js', 'PostgreSQL', 'Prisma'],
      github: 'https://github.com',
      demo: 'https://demo.com'
    }
  ]);

  const [skills, setSkills] = useState([
    {
      id: 1,
      title: 'Frontend Development',
      description: 'Creating responsive and interactive user interfaces',
      technologies: ['React', 'Next.js', 'TypeScript']
    },
    {
      id: 2,
      title: 'Backend Development',
      description: 'Building scalable server-side applications',
      technologies: ['Node.js', 'Express', 'MongoDB']
    }
  ]);

  const [experiences, setExperiences] = useState([
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'Tech Company',
      period: '2022 - Present',
      description: 'Leading frontend development team and building modern web applications'
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'Startup Inc',
      period: '2020 - 2022',
      description: 'Developed full-stack applications using modern technologies'
    }
  ]);

  const tabs = [
    { id: 'projects', label: 'Projects', icon: FiCode, data: projects, setData: setProjects },
    { id: 'skills', label: 'Skills', icon: FiUser, data: skills, setData: setSkills },
    { id: 'experience', label: 'Experience', icon: FiBriefcase, data: experiences, setData: setExperiences }
  ];

  const currentTab = tabs.find(tab => tab.id === activeTab);

  const handleAdd = () => {
    setEditingItem(null);
    setFormData({});
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      currentTab.setData(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingItem) {
      // Update existing item
      currentTab.setData(prev => 
        prev.map(item => 
          item.id === editingItem.id ? { ...formData, id: editingItem.id } : item
        )
      );
    } else {
      // Add new item
      const newItem = {
        ...formData,
        id: Date.now() // Simple ID generation
      };
      currentTab.setData(prev => [...prev, newItem]);
    }
    
    setShowModal(false);
    setFormData({});
    setEditingItem(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const renderFormFields = () => {
    switch (activeTab) {
      case 'projects':
        return (
          <>
            <FormGroup>
              <FormLabel>Title</FormLabel>
              <FormInput
                name="title"
                value={formData.title || ''}
                onChange={handleInputChange}
                placeholder="Project title"
                required
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Description</FormLabel>
              <FormTextarea
                name="description"
                value={formData.description || ''}
                onChange={handleInputChange}
                placeholder="Project description"
                required
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Technologies (comma-separated)</FormLabel>
              <FormInput
                name="technologies"
                value={Array.isArray(formData.technologies) ? formData.technologies.join(', ') : formData.technologies || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, technologies: e.target.value.split(', ') }))}
                placeholder="React, Node.js, MongoDB"
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>GitHub URL</FormLabel>
              <FormInput
                name="github"
                value={formData.github || ''}
                onChange={handleInputChange}
                placeholder="https://github.com/..."
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Demo URL</FormLabel>
              <FormInput
                name="demo"
                value={formData.demo || ''}
                onChange={handleInputChange}
                placeholder="https://demo.com"
              />
            </FormGroup>
          </>
        );
      case 'skills':
        return (
          <>
            <FormGroup>
              <FormLabel>Title</FormLabel>
              <FormInput
                name="title"
                value={formData.title || ''}
                onChange={handleInputChange}
                placeholder="Skill title"
                required
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Description</FormLabel>
              <FormTextarea
                name="description"
                value={formData.description || ''}
                onChange={handleInputChange}
                placeholder="Skill description"
                required
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Technologies (comma-separated)</FormLabel>
              <FormInput
                name="technologies"
                value={Array.isArray(formData.technologies) ? formData.technologies.join(', ') : formData.technologies || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, technologies: e.target.value.split(', ') }))}
                placeholder="React, TypeScript, CSS"
              />
            </FormGroup>
          </>
        );
      case 'experience':
        return (
          <>
            <FormGroup>
              <FormLabel>Job Title</FormLabel>
              <FormInput
                name="title"
                value={formData.title || ''}
                onChange={handleInputChange}
                placeholder="Job title"
                required
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Company</FormLabel>
              <FormInput
                name="company"
                value={formData.company || ''}
                onChange={handleInputChange}
                placeholder="Company name"
                required
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Period</FormLabel>
              <FormInput
                name="period"
                value={formData.period || ''}
                onChange={handleInputChange}
                placeholder="2020 - 2022"
                required
              />
            </FormGroup>
            <FormGroup>
              <FormLabel>Description</FormLabel>
              <FormTextarea
                name="description"
                value={formData.description || ''}
                onChange={handleInputChange}
                placeholder="Job description"
                required
              />
            </FormGroup>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Head>
        <title>Admin Panel - Portfolio</title>
        <meta name="description" content="Admin panel for managing portfolio content" />
      </Head>
      
      <AdminContainer>
        <AdminHeader>
          <HeaderContent>
            <AdminTitle>
              Admin <span className="gradient-text">Panel</span>
            </AdminTitle>
          </HeaderContent>
        </AdminHeader>

        <AdminContent>
          <TabContainer>
            {tabs.map((tab) => (
              <Tab
                key={tab.id}
                active={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <tab.icon size={18} />
                {tab.label}
              </Tab>
            ))}
          </TabContainer>

          <ActionBar>
            <h2 style={{ color: '#e2e8f0', margin: 0 }}>
              Manage {currentTab.label}
            </h2>
            <AddButton
              onClick={handleAdd}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FiPlus size={18} />
              Add {currentTab.label.slice(0, -1)}
            </AddButton>
          </ActionBar>

          <ItemsGrid>
            <AnimatePresence>
              {currentTab.data.map((item, index) => (
                <ItemCard
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <ItemHeader>
                    <div>
                      <ItemTitle>{item.title}</ItemTitle>
                      {item.company && (
                        <p style={{ color: '#94a3b8', fontSize: '0.9rem', margin: 0 }}>
                          {item.company} • {item.period}
                        </p>
                      )}
                    </div>
                    <ItemActions>
                      <ActionButton
                        onClick={() => handleEdit(item)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <FiEdit size={16} />
                      </ActionButton>
                      <ActionButton
                        variant="danger"
                        onClick={() => handleDelete(item.id)}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <FiTrash2 size={16} />
                      </ActionButton>
                    </ItemActions>
                  </ItemHeader>
                  
                  <ItemDescription>{item.description}</ItemDescription>
                  
                  {item.technologies && (
                    <ItemTags>
                      {item.technologies.map((tech, index) => (
                        <Tag key={index}>{tech}</Tag>
                      ))}
                    </ItemTags>
                  )}
                </ItemCard>
              ))}
            </AnimatePresence>
          </ItemsGrid>
        </AdminContent>

        <AnimatePresence>
          {showModal && (
            <Modal
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => e.target === e.currentTarget && setShowModal(false)}
            >
              <ModalContent
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
              >
                <ModalHeader>
                  <ModalTitle>
                    {editingItem ? 'Edit' : 'Add'} {currentTab.label.slice(0, -1)}
                  </ModalTitle>
                  <CloseButton
                    onClick={() => setShowModal(false)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FiX size={20} />
                  </CloseButton>
                </ModalHeader>

                <Form onSubmit={handleSubmit}>
                  {renderFormFields()}
                  
                  <FormActions>
                    <Button
                      type="button"
                      onClick={() => setShowModal(false)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="primary"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <FiSave size={16} />
                      {editingItem ? 'Update' : 'Create'}
                    </Button>
                  </FormActions>
                </Form>
              </ModalContent>
            </Modal>
          )}
        </AnimatePresence>
      </AdminContainer>
    </>
  );
};

export default Admin;