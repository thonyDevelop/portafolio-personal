import React from 'react';
import { Card } from 'antd';
import { CheckCircleOutlined } from '@ant-design/icons';

export interface SkillCardProps {
  title: string;
  icon?: string;
  description?: string;
  skills: string[];
}

const SkillCard: React.FC<SkillCardProps> = ({ title, icon, description, skills }) => {
  return (
    <Card
      title={
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {icon && <span style={{ fontSize: '24px' }}>{icon}</span>}
          <span>{title}</span>
        </div>
      }
      variant="borderless"
      style={{
        height: '100%',
        boxShadow: 'var(--shadow-sm)',
        transition: 'all var(--transition-normal)',
      }}
      hoverable
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        e.currentTarget.style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {description && (
        <p style={{ marginBottom: '16px', color: 'var(--text-secondary)' }}>
          {description}
        </p>
      )}
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {skills.map((skill, index) => (
          <li
            key={index}
            style={{
              marginBottom: '12px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <CheckCircleOutlined
              style={{ color: 'var(--primary-color)', marginRight: '8px' }}
            />
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default SkillCard;

