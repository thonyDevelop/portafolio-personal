import React from 'react';
import { Row, Col, Empty } from 'antd';
import SectionHeader from '../../molecules/SectionHeader/SectionHeader';
import ProjectCard from '../../molecules/ProjectCard/ProjectCard';
import { projects } from '../../constants/data';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="section">
      <SectionHeader
        title="Proyectos Personales"
        subtitle="Algunos de los proyectos en los que he trabajado"
      />
      {projects.length > 0 ? (
        <Row gutter={[24, 24]}>
          {projects.map((project) => (
            <Col xs={24} sm={12} lg={8} key={project.id}>
              <ProjectCard {...project} />
            </Col>
          ))}
        </Row>
      ) : (
        <Empty
          description="Próximamente agregaré mis proyectos aquí"
          style={{ margin: '48px 0' }}
        />
      )}
    </section>
  );
};

export default Projects;

