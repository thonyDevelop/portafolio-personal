import React from 'react';
import { Typography, Space, Button } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import { personalInfo } from '../../constants/data';

const { Title, Paragraph } = Typography;

const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 64;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background: `linear-gradient(135deg, var(--gradient-start) 0%, var(--gradient-end) 100%)`,
        color: '#fff',
        textAlign: 'center',
        padding: '100px 50px 50px',
      }}
      className="fade-in"
    >
      <Space direction="vertical" size="large" align="center">
        <Title
          level={1}
          style={{
            color: '#fff',
            fontSize: 'clamp(32px, 8vw, 64px)',
            marginBottom: '24px',
            fontWeight: 700,
          }}
        >
          {personalInfo.name}
        </Title>
        <Paragraph
          style={{
            color: '#fff',
            fontSize: 'clamp(18px, 4vw, 24px)',
            maxWidth: '800px',
            marginBottom: '16px',
            opacity: 0.95,
          }}
        >
          {personalInfo.title}
        </Paragraph>
        <Paragraph
          style={{
            color: '#fff',
            fontSize: 'clamp(14px, 3vw, 18px)',
            maxWidth: '600px',
            marginBottom: '32px',
            opacity: 0.9,
          }}
        >
          {personalInfo.experience} de experiencia desarrollando software
        </Paragraph>
        <Button
          type="primary"
          size="large"
          icon={<DownOutlined />}
          onClick={() => scrollToSection('about')}
          style={{
            background: '#fff',
            color: 'var(--gradient-start)',
            border: 'none',
            height: '48px',
            paddingLeft: '32px',
            paddingRight: '32px',
            fontSize: '16px',
            fontWeight: 600,
            boxShadow: 'var(--shadow-md)',
          }}
        >
          Conoce más sobre mí
        </Button>
      </Space>
    </section>
  );
};

export default Hero;

