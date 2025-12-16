import React from 'react';
import { Divider } from 'antd';
import Title from '../../atoms/Title/Title';
import Text from '../../atoms/Text/Text';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle }) => {
  return (
    <div style={{ textAlign: 'center', marginBottom: '48px' }}>
      <Title level={2} style={{ marginBottom: '8px' }}>
        {title}
      </Title>
      {subtitle && (
        <Text type="secondary" style={{ fontSize: '16px' }}>
          {subtitle}
        </Text>
      )}
      <Divider />
    </div>
  );
};

export default SectionHeader;

