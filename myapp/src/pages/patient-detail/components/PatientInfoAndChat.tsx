import React, { useState } from 'react';
import {
  Card,
  Row,
  Col,
  Statistic,
  Tag,
  Avatar,
  Space,
  Button,
  Descriptions,
  Input,
  List,
  Avatar as AntAvatar
} from 'antd';
import {
  UserOutlined,
  SendOutlined,
  RobotOutlined,
  UserOutlined as UserIcon
} from '@ant-design/icons';
import { Patient } from '../types';

interface Message {
  id: string;
  role: 'doctor' | 'patient' | 'assistant';
  name: string;
  content: string;
  time: string;
}

interface PatientInfoAndChatProps {
  patient: Patient;
  getStatusColor: (status: string) => string;
  getStatusText: (status: string) => string;
  initialMessages?: Message[];
}

const PatientInfoAndChat: React.FC<PatientInfoAndChatProps> = ({
  patient,
  getStatusColor,
  getStatusText,
  initialMessages = []
}) => {
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;

    const newMessage: Message = {
      id: `m${Date.now()}`,
      role: 'doctor',
      name: '主治医生',
      content: chatInput,
      time: new Date().toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setMessages(prev => [...prev, newMessage]);
    setChatInput('');
  };

  const getMessageIcon = (role: string) => {
    switch (role) {
      case 'assistant':
        return <RobotOutlined />;
      case 'doctor':
        return <UserIcon />;
      case 'patient':
        return <UserOutlined />;
      default:
        return <UserOutlined />;
    }
  };

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      padding: '16px',
      gap: '16px'
    }}>
      {/* 顶部状态卡片 */}
      <Card size="small">
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={8}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Avatar size={48} icon={<UserOutlined />} style={{ marginRight: 12 }} />
              <div>
                <h3 style={{ margin: 0 }}>{patient.name}</h3>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>
                  {patient.age}岁 | {patient.gender} | {patient.phone}
                </p>
              </div>
            </div>
          </Col>
          <Col xs={24} sm={10}>
            <Space wrap>
              <Tag color="blue">{patient.department}</Tag>
              <Tag color={patient.status === 'active' ? 'green' : 'red'}>
                {patient.status === 'active' ? '在管' : '暂停'}
              </Tag>
              <Tag color={getStatusColor(patient.riskLevel)}>
                {patient.riskLevel === 'high' ? '高风险' :
                 patient.riskLevel === 'medium' ? '中风险' : '低风险'}
              </Tag>
            </Space>
          </Col>
          <Col xs={24} sm={6}>
            <Row gutter={[8, 8]}>
              <Col span={12}>
                <Statistic
                  title="依从性"
                  value={patient.complianceRate}
                  suffix="%"
                  valueStyle={{ color: '#1890ff', fontSize: '16px' }}
                />
              </Col>
              <Col span={12}>
                <Statistic
                  title="异常项"
                  value={patient.abnormalCount}
                  suffix="项"
                  valueStyle={{ color: '#fa541c', fontSize: '16px' }}
                />
              </Col>
            </Row>
          </Col>
        </Row>
      </Card>

      {/* 中间内容区域 */}
      <Row gutter={[16, 16]} style={{ flex: 1, minHeight: 0 }}>
        {/* 左侧：患者信息 */}
        <Col xs={24} lg={8}>
          <Card title="患者信息" size="small" style={{ height: '100%' }}>
            <Space style={{ marginBottom: 16 }}>
              <Avatar size={40} icon={<UserOutlined />} />
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{patient.name}</div>
                <div style={{ color: '#666', fontSize: '12px' }}>
                  {patient.age}岁 · {patient.gender} · {patient.phone}
                </div>
              </div>
            </Space>
            <Descriptions size="small" column={1}>
              <Descriptions.Item label="科室">
                <Tag color="blue">{patient.department}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="状态">
                <Tag color={patient.status === 'active' ? 'green' : 'red'}>
                  {patient.status === 'active' ? '在管' : '暂停'}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="风险">
                <Tag color={getStatusColor(patient.riskLevel)}>
                  {patient.riskLevel === 'high' ? '高风险' :
                   patient.riskLevel === 'medium' ? '中风险' : '低风险'}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="诊断">{patient.diagnosis}</Descriptions.Item>
              <Descriptions.Item label="入院/出院">
                {patient.admissionDate} / {patient.dischargeDate}
              </Descriptions.Item>
              <Descriptions.Item label="上次/下次随访">
                {patient.lastVisit} / {patient.nextVisit}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>

        {/* 右侧：对话区域 */}
        <Col xs={24} lg={16}>
          <Card
            title="医生对话"
            size="small"
            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
          >
            {/* 消息列表 */}
            <div style={{ flex: 1, overflow: 'auto', padding: '8px 0' }}>
              <List
                dataSource={messages}
                renderItem={(message) => (
                  <List.Item style={{ padding: '8px 0', border: 'none' }}>
                    <List.Item.Meta
                      avatar={
                        <AntAvatar
                          size="small"
                          icon={getMessageIcon(message.role)}
                          style={{
                            backgroundColor: message.role === 'assistant' ? '#1890ff' :
                                           message.role === 'doctor' ? '#52c41a' : '#fa541c'
                          }}
                        />
                      }
                      title={
                        <Space size="small">
                          <span style={{ fontWeight: 'bold', fontSize: '14px' }}>{message.name}</span>
                          <span style={{ fontSize: '11px', color: '#999' }}>
                            {message.time}
                          </span>
                          <Tag size="small" color={
                            message.role === 'assistant' ? 'blue' :
                            message.role === 'doctor' ? 'green' : 'red'
                          }>
                            {message.role === 'assistant' ? 'AI助手' :
                             message.role === 'doctor' ? '医生' : '患者'}
                          </Tag>
                        </Space>
                      }
                      description={
                        <div style={{ marginTop: '4px', lineHeight: '1.5' }}>
                          {message.content}
                        </div>
                      }
                    />
                  </List.Item>
                )}
              />
            </div>
          </Card>
        </Col>
      </Row>

      {/* 底部输入框区域 */}
      <Card size="small" style={{ margin: 0 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <Input
            placeholder="输入消息..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onPressEnter={handleSendMessage}
            style={{ flex: 1 }}
            size="large"
          />
          <Button
            type="primary"
            icon={<SendOutlined />}
            onClick={handleSendMessage}
            disabled={!chatInput.trim()}
            size="large"
          >
            发送
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default PatientInfoAndChat;
