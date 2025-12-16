import React from 'react';
import { Row, Col, Avatar } from 'antd';
import SectionHeader from '../../molecules/SectionHeader/SectionHeader';
import Title from '../../atoms/Title/Title';
import Text from '../../atoms/Text/Text';
import { personalInfo } from '../../constants/data';

const About: React.FC = () => {
  return (
    <section id="about" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <SectionHeader
        title="Sobre mí"
        subtitle="Conoce más sobre mi experiencia y pasión por el desarrollo"
      />
      <Row justify="center" gutter={[48, 48]}>
        <Col xs={24} md={8} style={{ textAlign: 'center' }}>
          <Avatar
            size={200}
            src="/img/aog.jpeg"
            style={{
              marginBottom: '24px',
              border: '4px solid #fff',
              boxShadow: 'var(--shadow-md)',
            }}
          />
        </Col>
        <Col xs={24} md={16}>
          <Title level={3} style={{ marginBottom: '16px' }}>
            {personalInfo.name}
          </Title>
          <Text
            style={{
              fontSize: '18px',
              display: 'block',
              marginBottom: '24px',
              color: 'var(--text-secondary)',
            }}
          >
            {personalInfo.title} • {personalInfo.experience} de experiencia
          </Text>
          <Text
            style={{
              fontSize: '16px',
              lineHeight: '1.8',
              display: 'block',
              marginBottom: '16px',
            }}
          >
            {personalInfo.description}
          </Text>
          <Text
            style={{
              fontSize: '16px',
              lineHeight: '1.8',
              display: 'block',
            }}
          >
            {personalInfo.detailedDescription}
          </Text>
        </Col>
      </Row>
    </section>
  );
};

export default About;

