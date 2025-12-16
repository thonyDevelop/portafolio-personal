import React from 'react';
import { Layout } from 'antd';
import Header from '../../organisms/Header/Header';

const { Content, Footer } = Layout;

export interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header />
      <Content style={{ marginTop: 64 }}>{children}</Content>
      <Footer
        style={{
          textAlign: 'center',
          background: 'var(--bg-dark)',
          color: 'var(--text-inverse)',
          padding: '24px 50px',
        }}
      >
        Anthony Ortiz © {new Date().getFullYear()} - Ingeniero de Software
      </Footer>
    </Layout>
  );
};

export default MainLayout;

