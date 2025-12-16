import React from 'react';
import { Layout } from 'antd';
import MainLayout from './templates/MainLayout/MainLayout';
import Home from './pages/Home/Home';

const App: React.FC = () => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <MainLayout>
        <Home />
      </MainLayout>
    </Layout>
  );
};

export default App;

