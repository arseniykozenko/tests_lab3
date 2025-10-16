import React, { useState } from 'react';
import { Form, Input, Button, Typography, Alert } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';

const { Title } = Typography;

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [loginError, setLoginError] = useState('');

  const onFinish = (values) => {
    if (values.username === 'admin' && values.password === 'secret123') {
      setUsername(values.username);
      setIsLoggedIn(true);
    } else {
      setLoginError('Неправильное имя пользователя или пароль!');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  if (isLoggedIn) {
    return (
      <div
        style={{
          maxWidth: 400,
          margin: '100px auto',
          padding: '20px',
          textAlign: 'center',
        }}
        data-testid="logged-in-screen"
      >
        <Title level={3}>Добро пожаловать, {username}!</Title>
        <Button
          id="logout-button"
          type="primary"
          danger
          onClick={handleLogout}
        >
          Выйти (Logout)
        </Button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 400, margin: '100px auto', padding: '20px' }}>
      <Title level={2} style={{ textAlign: 'center' }}>
        Авторизация
      </Title>
      {loginError && (
        <Alert
          id="login-error-message"
          message={loginError}
          type="error"
          showIcon
          style={{ marginBottom: 20 }}
        />
      )}
      <Form
        name="login"
        initialValues={{ remember: true }}
        onFinish={onFinish}
        autoComplete="off"
        layout="vertical"
      >
        <Form.Item
          label="Имя пользователя"
          name="username"
          rules={[{ required: true, message: 'Пожалуйста, введите имя пользователя!' }]}
        >
          <Input
            id="username" 
            prefix={<UserOutlined />}
            placeholder="admin"
          />
        </Form.Item>

        <Form.Item
          label="Пароль"
          name="password"
          rules={[{ required: true, message: 'Пожалуйста, введите пароль!' }]}
        >
          <Input.Password
            id="password"
            prefix={<LockOutlined />}
            placeholder="••••••••"
          />
        </Form.Item>

        <Form.Item>
          <Button
            id="login-button" 
            type="primary"
            htmlType="submit"
            block
          >
            Войти
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default App;