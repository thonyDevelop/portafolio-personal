import React, { useState } from 'react';
import { Row, Col, Form, Input, Button, message, Typography } from 'antd';
import {
  MailOutlined,
  LinkedinOutlined,
  GithubOutlined,
} from '@ant-design/icons';
import emailjs from '@emailjs/browser';
import SectionHeader from '../../molecules/SectionHeader/SectionHeader';
import Text from '../../atoms/Text/Text';
import { EMAILJS_CONFIG } from '../../constants/config';
import type { ContactFormData } from '../../types';

const { TextArea } = Input;
const { Title } = Typography;

const Contact: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: ContactFormData) => {
    setLoading(true);
    try {
      // Usar EmailJS
      if (
        EMAILJS_CONFIG.SERVICE_ID !== 'YOUR_SERVICE_ID' &&
        EMAILJS_CONFIG.TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
        EMAILJS_CONFIG.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY'
      ) {
        await emailjs.send(
          EMAILJS_CONFIG.SERVICE_ID,
          EMAILJS_CONFIG.TEMPLATE_ID,
          {
            from_name: values.name,
            from_email: values.email,
            message: values.message,
          },
          EMAILJS_CONFIG.PUBLIC_KEY
        );
        message.success('¡Mensaje enviado! Te contactaré pronto.');
        form.resetFields();
      } else {
        // Fallback: mostrar mensaje de éxito sin enviar
        console.log('Form values:', values);
        message.success(
          '¡Mensaje recibido! Por favor configura EmailJS en src/constants/config.ts para habilitar el envío.'
        );
        form.resetFields();
      }
    } catch (error) {
      console.error('Error sending email:', error);
      message.error('Hubo un error al enviar el mensaje. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <SectionHeader
        title="Contacto"
        subtitle="¿Tienes un proyecto en mente? ¡Hablemos!"
      />
      <Row gutter={[48, 48]}>
        <Col xs={24} md={12}>
          <div>
            <Title level={4} style={{ marginBottom: '24px' }}>
              Información de contacto
            </Title>
            <div style={{ marginBottom: '24px' }}>
              <MailOutlined
                style={{ marginRight: '12px', fontSize: '20px', color: 'var(--primary-color)' }}
              />
              <Text style={{ fontSize: '16px' }}>
                <a href="mailto:contacto@anthonyortiz.dev">contacto@anthonyortiz.dev</a>
              </Text>
            </div>
            <div style={{ marginBottom: '24px' }}>
              <LinkedinOutlined
                style={{ marginRight: '12px', fontSize: '20px', color: 'var(--primary-color)' }}
              />
              <Text style={{ fontSize: '16px' }}>
                <a
                  href="https://www.linkedin.com/in/anthony-ortiz-geronimo/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </Text>
            </div>
            <div>
              <GithubOutlined
                style={{ marginRight: '12px', fontSize: '20px', color: 'var(--primary-color)' }}
              />
              <Text style={{ fontSize: '16px' }}>
                <a
                  href="https://github.com/anthony-ortiz"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </Text>
            </div>
          </div>
        </Col>
        <Col xs={24} md={12}>
          <Form form={form} layout="vertical" onFinish={onFinish}>
            <Form.Item
              name="name"
              label="Nombre"
              rules={[{ required: true, message: 'Por favor ingresa tu nombre' }]}
            >
              <Input placeholder="Tu nombre" size="large" />
            </Form.Item>
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'Por favor ingresa tu email' },
                { type: 'email', message: 'Email inválido' },
              ]}
            >
              <Input placeholder="tu@email.com" size="large" />
            </Form.Item>
            <Form.Item
              name="message"
              label="Mensaje"
              rules={[{ required: true, message: 'Por favor escribe un mensaje' }]}
            >
              <TextArea rows={6} placeholder="Tu mensaje..." />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" block size="large" loading={loading}>
                Enviar Mensaje
              </Button>
            </Form.Item>
          </Form>
        </Col>
      </Row>
    </section>
  );
};

export default Contact;

