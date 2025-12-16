import React from 'react';
import { Card, Space } from 'antd';
import { GithubOutlined, LinkOutlined } from '@ant-design/icons';
import TechBadge from '../TechBadge/TechBadge';
import type { Project } from '../../types';

export interface ProjectCardProps extends Project {}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  technologies,
  githubUrl,
  demoUrl,
  imageUrl,
}) => {
  const actions = [];

  if (githubUrl) {
    actions.push(
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        key="github"
        style={{ color: 'inherit' }}
      >
        <GithubOutlined /> GitHub
      </a>
    );
  }

  if (demoUrl) {
    actions.push(
      <a
        href={demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        key="demo"
        style={{ color: 'inherit' }}
      >
        <LinkOutlined /> Demo
      </a>
    );
  }

  return (
    <Card
      title={title}
      variant="borderless"
      style={{
        height: '100%',
        boxShadow: 'var(--shadow-sm)',
        transition: 'all var(--transition-normal)',
      }}
      hoverable
      actions={actions.length > 0 ? actions : undefined}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        e.currentTarget.style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: 'var(--radius-md)',
            marginBottom: '16px',
          }}
        />
      )}
      <p style={{ marginBottom: '16px', color: 'var(--text-secondary)', minHeight: '60px' }}>
        {description}
      </p>
      <Space wrap>
        {technologies.map((tech, index) => (
          <TechBadge key={index} technology={tech} />
        ))}
      </Space>
    </Card>
  );
};

export default ProjectCard;

