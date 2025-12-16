import React from 'react';
import { Tag } from 'antd';

export interface TechBadgeProps {
  technology: string;
  color?: string;
}

const TechBadge: React.FC<TechBadgeProps> = ({ technology, color = 'blue' }) => {
  return <Tag color={color}>{technology}</Tag>;
};

export default TechBadge;

