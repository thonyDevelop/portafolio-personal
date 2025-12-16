import React from 'react';
import { Typography } from 'antd';
import type { TitleProps as AntTitleProps } from 'antd/es/typography/Title';

const { Title: AntTitle } = Typography;

export interface TitleProps extends AntTitleProps {
  level?: 1 | 2 | 3 | 4 | 5;
  children: React.ReactNode;
}

const Title: React.FC<TitleProps> = ({ level = 1, children, ...props }) => {
  return (
    <AntTitle level={level} {...props}>
      {children}
    </AntTitle>
  );
};

export default Title;

