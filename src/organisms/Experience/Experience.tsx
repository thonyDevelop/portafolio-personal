import React from 'react';
import { Row, Col, Timeline, Card } from 'antd';
import SectionHeader from '../../molecules/SectionHeader/SectionHeader';
import TechBadge from '../../molecules/TechBadge/TechBadge';
import { experiences } from '../../constants/data';
import type { Experience as ExperienceType } from '../../types';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <SectionHeader
        title="Experiencia"
        subtitle="Mi trayectoria profesional"
      />
      <Row justify="center">
        <Col xs={24} md={20} lg={16}>
          <Timeline
            mode="left"
            items={experiences.map((exp: ExperienceType) => ({
              children: (
                <Card
                  variant="borderless"
                  style={{
                    marginBottom: '16px',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <h3 style={{ marginBottom: '8px', fontSize: '20px' }}>
                    {exp.title}
                    {exp.company && (
                      <span style={{ color: 'var(--text-secondary)', marginLeft: '8px' }}>
                        @ {exp.company}
                      </span>
                    )}
                  </h3>
                  <p
                    style={{
                      color: 'var(--primary-color)',
                      marginBottom: '12px',
                      fontWeight: 500,
                    }}
                  >
                    {exp.period}
                  </p>
                  <p style={{ marginBottom: '16px', lineHeight: '1.8' }}>{exp.description}</p>
                  {exp.technologies && exp.technologies.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {exp.technologies.map((tech, index) => (
                        <TechBadge key={index} technology={tech} />
                      ))}
                    </div>
                  )}
                </Card>
              ),
            }))}
          />
        </Col>
      </Row>
    </section>
  );
};

export default Experience;

