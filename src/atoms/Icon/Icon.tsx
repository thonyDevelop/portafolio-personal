import React from 'react';
import * as Icons from '@ant-design/icons';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: keyof typeof Icons;
  style?: React.CSSProperties;
  className?: string;
}

const Icon: React.FC<IconProps> = ({ name, ...props }) => {
  const IconComponent = Icons[name] as React.ComponentType<any>;
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }
  
  return <IconComponent {...props} />;
};

export default Icon;

