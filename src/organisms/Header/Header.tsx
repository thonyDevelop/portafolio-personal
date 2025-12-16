import React, { useState, useEffect } from 'react';
import { Layout, Menu } from 'antd';
import {
  HomeOutlined,
  UserOutlined,
  CodeOutlined,
  FolderOutlined,
  MailOutlined,
} from '@ant-design/icons';

const { Header: AntHeader } = Layout;

const Header: React.FC = () => {
  const [selectedKey, setSelectedKey] = useState('home');

  const menuItems = [
    { key: 'home', icon: <HomeOutlined />, label: 'Inicio' },
    { key: 'about', icon: <UserOutlined />, label: 'Sobre mí' },
    { key: 'skills', icon: <CodeOutlined />, label: 'Habilidades' },
    { key: 'experience', icon: <UserOutlined />, label: 'Experiencia' },
    { key: 'projects', icon: <FolderOutlined />, label: 'Proyectos' },
    { key: 'contact', icon: <MailOutlined />, label: 'Contacto' },
  ];

  const handleMenuClick = (e: { key: string }) => {
    setSelectedKey(e.key);
    const element = document.getElementById(e.key);
    if (element) {
      const headerOffset = 64;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setSelectedKey(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AntHeader
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 1000,
        background: '#fff',
        boxShadow: 'var(--shadow-sm)',
        padding: '0 50px',
      }}
    >
      <Menu
        mode="horizontal"
        items={menuItems}
        selectedKeys={[selectedKey]}
        onClick={handleMenuClick}
        style={{
          lineHeight: '64px',
          borderBottom: 'none',
        }}
      />
    </AntHeader>
  );
};

export default Header;

