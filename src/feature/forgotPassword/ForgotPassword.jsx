import React, { useState } from 'react';
import { UserOutlined, ArrowLeftOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { 
  Button, 
  Input, 
  FormItem, 
  Typography 
} from '../../components/common';
import { AuthLayout, AuthCard } from '../../components/auth';

const { Text, Link } = Typography;

// Validation schema using Yup
const validationSchema = Yup.object({
  email: Yup.string()
    .email('Please enter a valid email address')
    .required('Please input your email!')
});

const ForgotPassword = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (values) => {
    setLoading(true);
    
    try {
      // Simulate API call for password reset
      console.log('Password reset requested for:', values.email);
      
      setSuccess(true);
      
      // Auto redirect to login after 3 seconds
      setTimeout(() => {
        navigate('/login');
      }, 3000);
      
    } catch (error) {
      console.error('Password reset failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  return (
    <AuthLayout>
      <AuthCard
        title={success ? 'Check Your Email' : 'Forgot Password?'}
        subtitle={success 
          ? 'We\'ve sent a password reset link to your email address'
          : 'Enter your email address and we\'ll send you a link to reset your password'
        }
        copyrightAnimationDelay="0.5s"
      >
        {!success ? (
          <Formik
            initialValues={{ email: '' }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ values, errors, touched, handleChange, handleBlur, handleSubmit: formikSubmit }) => (
              <Form className="animated-form" style={{ width: '100%' }}>
                <FormItem
                  label="Email Address"
                  error={touched.email && errors.email}
                  className="form-item-animated"
                  animationDelay="0.2s"
                >
                  <Input
                    name="email"
                    prefix={<UserOutlined />}
                    placeholder="Enter your email address"
                    type="email"
                    animated={true}
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.email && errors.email}
                  />
                </FormItem>

                <FormItem 
                  className="form-item-animated"
                  animationDelay="0.3s"
                  style={{ marginTop: '24px' }}
                >
                  <Button
                    variant="primary"
                    htmlType="submit"
                    loading={loading}
                    block
                    onClick={formikSubmit}
                  >
                    {loading ? 'Sending Reset Link...' : 'Send Reset Link'}
                  </Button>
                </FormItem>

                <FormItem 
                  className="form-item-animated"
                  animationDelay="0.4s"
                  style={{ marginTop: '16px' }}
                >
                  <Button
                    variant="secondary"
                    block
                    icon={<ArrowLeftOutlined />}
                    onClick={handleBackToLogin}
                  >
                    Back to Login
                  </Button>
                </FormItem>
              </Form>
            )}
          </Formik>
        ) : (
          <div className="success-section form-item-animated" style={{ animationDelay: '0.2s' }}>
            <CheckCircleOutlined 
              style={{ 
                fontSize: '48px', 
                color: '#52c41a', 
                marginBottom: '16px' 
              }} 
            />
            <Text 
              type="secondary" 
              style={{ 
                display: 'block', 
                marginBottom: '24px',
                fontSize: '14px'
              }}
            >
              Didn't receive the email? Check your spam folder or{' '}
              <Link onClick={() => setSuccess(false)}>try again</Link>
            </Text>
            
            <Button
              variant="secondary"
              block
              icon={<ArrowLeftOutlined />}
              onClick={handleBackToLogin}
            >
              Back to Login
            </Button>
          </div>
        )}
      </AuthCard>
    </AuthLayout>
  );
};

export default ForgotPassword;
