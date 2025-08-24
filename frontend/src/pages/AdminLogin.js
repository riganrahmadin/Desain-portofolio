import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiUser, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import AnimatedButton from '../components/AnimatedButton';

const LoginContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  padding: ${props => props.theme.spacing.lg};
`;

const LoginCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: ${props => props.theme.borderRadius.xl};
  padding: ${props => props.theme.spacing.xxl};
  width: 100%;
  max-width: 400px;
  box-shadow: ${props => props.theme.shadows.xl};
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: ${props => props.theme.spacing.lg};
  color: #1e293b;
  font-size: ${props => props.theme.fontSizes.xxl};
  font-weight: 700;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.lg};
`;

const InputGroup = styled.div`
  position: relative;
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const Input = styled.input`
  width: 100%;
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  padding-left: 3rem;
  background: rgba(248, 250, 252, 0.8);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: ${props => props.theme.borderRadius.md};
  color: #1e293b;
  font-size: ${props => props.theme.fontSizes.md};
  transition: all ${props => props.theme.transitions.fast};

  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }

  &::placeholder {
    color: #64748b;
  }
`;

const InputIcon = styled.div`
  position: absolute;
  left: 1rem;
  color: #64748b;
  z-index: 1;
`;

const TogglePasswordButton = styled.button`
  position: absolute;
  right: 1rem;
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;

  &:hover {
    color: ${props => props.theme.colors.primary};
  }
`;

const ErrorMessage = styled.div`
  color: ${props => props.theme.colors.error};
  font-size: ${props => props.theme.fontSizes.sm};
  margin-top: ${props => props.theme.spacing.xs};
  text-align: center;
`;

const CredentialsInfo = styled.div`
  background: rgba(99, 102, 241, 0.1);
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: ${props => props.theme.borderRadius.md};
  padding: ${props => props.theme.spacing.md};
  margin-bottom: ${props => props.theme.spacing.lg};
  text-align: center;
`;

const CredentialsTitle = styled.h3`
  color: #1e293b;
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: 600;
  margin-bottom: ${props => props.theme.spacing.xs};
`;

const CredentialsText = styled.p`
  color: #64748b;
  font-size: ${props => props.theme.fontSizes.xs};
  margin: 0;
  
  strong {
    color: #1e293b;
    font-weight: 600;
  }
`;

const AdminLogin = () => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Simulasi login - dalam implementasi nyata, ini akan memanggil API
      if (credentials.username === 'admin' && credentials.password === 'admin123') {
        // Simpan token atau session
        localStorage.setItem('adminToken', 'admin-authenticated');
        localStorage.setItem('adminUser', JSON.stringify({ username: credentials.username }));
        
        // Redirect ke dashboard admin
        navigate('/admin/dashboard');
      } else {
        setError('Username atau password salah');
      }
    } catch (err) {
      setError('Terjadi kesalahan saat login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LoginContainer>
      <LoginCard
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Title>Admin Login</Title>
        
        <CredentialsInfo>
          <CredentialsTitle>Kredensial Default</CredentialsTitle>
          <CredentialsText>
            <strong>Username:</strong> admin<br/>
            <strong>Password:</strong> admin123
          </CredentialsText>
        </CredentialsInfo>
        
        <Form onSubmit={handleSubmit}>
          <InputGroup>
            <InputWrapper>
              <InputIcon>
                <FiUser size={18} />
              </InputIcon>
              <Input
                type="text"
                name="username"
                placeholder="Username"
                value={credentials.username}
                onChange={handleInputChange}
                required
              />
            </InputWrapper>
          </InputGroup>

          <InputGroup>
            <InputWrapper>
              <InputIcon>
                <FiLock size={18} />
              </InputIcon>
              <Input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                value={credentials.password}
                onChange={handleInputChange}
                required
              />
              <TogglePasswordButton
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </TogglePasswordButton>
            </InputWrapper>
          </InputGroup>

          {error && <ErrorMessage>{error}</ErrorMessage>}

          <AnimatedButton
            type="submit"
            variant="primary"
            size="lg"
            disabled={isLoading}
            style={{ width: '100%', marginTop: '1rem' }}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </AnimatedButton>
        </Form>
      </LoginCard>
    </LoginContainer>
  );
};

export default AdminLogin;