import React, { useState, useRef, useEffect } from 'react';
import { 
  Input, 
  Button, 
  Avatar, 
  Typography, 
  Space, 
  Divider,
  Tooltip,
  Badge,
  Card,
  message
} from 'antd';
import { 
  SendOutlined,
  SmileOutlined,
  PictureOutlined,
  PaperClipOutlined,
  VideoCameraOutlined,
  PhoneOutlined,
  FormOutlined,
  RightOutlined,
  UserOutlined
} from '@ant-design/icons';
import { ChatMessage, PatientDetail } from '../data';

const { TextArea } = Input;
const { Text, Title } = Typography;

interface ChatDetailAreaProps {
  selectedPatientId?: string;
  patientDetail?: PatientDetail;
  messages: ChatMessage[];
  onSendMessage: (content: string) => void;
  onShowPatientDetail: () => void;
}

const ChatDetailArea: React.FC<ChatDetailAreaProps> = ({
  selectedPatientId,
  patientDetail,
  messages,
  onSendMessage,
  onShowPatientDetail,
}) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (inputValue.trim()) {
      onSendMessage(inputValue.trim());
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const renderMessage = (msg: ChatMessage) => {
    const isUser = msg.type === 'user'; // 患者消息
    const isAI = msg.type === 'ai';
    const isDoctor = msg.type === 'doctor'; // 医生（我）的消息

    return (
      <div 
        key={msg.id}
        style={{
          display: 'flex',
          justifyContent: isDoctor ? 'flex-end' : 'flex-start', // 医生消息在右边，患者消息在左边
          marginBottom: '16px',
        }}
      >
        <div style={{ maxWidth: '70%' }}>
          {!isDoctor && (
            <div style={{ marginBottom: '4px', display: 'flex', alignItems: 'center' }}>
              <Avatar 
                size="small" 
                style={{ 
                  backgroundColor: isAI ? '#52c41a' : '#f56a00',
                  marginRight: '8px'
                }}
              >
                {isAI ? 'AI' : (patientDetail?.name?.[0] || 'P')}
              </Avatar>
              <Text type="secondary" style={{ fontSize: '12px' }}>
                {isAI ? 'AI助手' : patientDetail?.name || '患者'}
              </Text>
            </div>
          )}
          
          <div
            style={{
              padding: '12px 16px',
              borderRadius: '8px',
              backgroundColor: isDoctor ? '#1890ff' : (isAI ? '#f6ffed' : '#fff'),
              color: isDoctor ? 'white' : 'inherit',
              border: !isDoctor ? '1px solid #f0f0f0' : 'none',
              whiteSpace: 'pre-wrap',
              lineHeight: '1.5',
            }}
          >
            {msg.content}
          </div>
          
          <div 
            style={{ 
              textAlign: isDoctor ? 'right' : 'left',
              marginTop: '4px'
            }}
          >
            <Text type="secondary" style={{ fontSize: '11px' }}>
              {msg.timestamp}
            </Text>
          </div>
        </div>
      </div>
    );
  };

  if (!selectedPatientId || !patientDetail) {
    return (
      <div 
        style={{ 
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#fafafa',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <UserOutlined style={{ fontSize: '48px', color: '#d9d9d9', marginBottom: '16px' }} />
          <Text type="secondary">请选择患者开始对话</Text>
        </div>
      </div>
    );
  }

  return (
    <div 
      style={{ 
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: 'white',
      }}
    >
      {/* 顶部标题栏 */}
      <div 
        style={{ 
          padding: '16px 24px',
          backgroundColor: 'white',
          borderBottom: '1px solid #f0f0f0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <Title level={5} style={{ margin: 0, marginBottom: '4px' }}>
            {patientDetail.name} - 诊后管理中心 - {patientDetail.department}
          </Title>
          <Space split={<Divider type="vertical" />}>
            <Text type="secondary">{patientDetail.doctor}</Text>
            <Text type="secondary">{patientDetail.diagnosis}</Text>
            <Badge 
              color={
                patientDetail.riskLevel === 'high' ? 'red' : 
                patientDetail.riskLevel === 'medium' ? 'orange' : 'green'
              }
              text={
                patientDetail.riskLevel === 'high' ? '高风险' : 
                patientDetail.riskLevel === 'medium' ? '中风险' : '低风险'
              }
            />
          </Space>
        </div>
        
        <Button 
          type="text" 
          icon={<RightOutlined />}
          onClick={onShowPatientDetail}
          style={{ 
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
        </Button>
      </div>

      {/* 聊天记录区 */}
      <div 
        style={{ 
          flex: 1,
          padding: '16px 24px',
          overflowY: 'auto',
          backgroundColor: '#fafafa',
        }}
      >
        {messages.map(renderMessage)}
        <div ref={messagesEndRef} />
      </div>

      {/* 功能工具栏 */}
      <div 
        style={{ 
          padding: '12px 24px',
          backgroundColor: 'white',
          borderTop: '1px solid #f0f0f0',
        }}
      >
        <Space size="middle">
          <Tooltip title="表情">
            <Button 
              type="text" 
              icon={<SmileOutlined />}
              onClick={() => message.info('表情功能开发中')}
            />
          </Tooltip>
          <Tooltip title="图片">
            <Button 
              type="text" 
              icon={<PictureOutlined />}
              onClick={() => message.info('图片发送功能开发中')}
            />
          </Tooltip>
          <Tooltip title="文件">
            <Button 
              type="text" 
              icon={<PaperClipOutlined />}
              onClick={() => message.info('文件发送功能开发中')}
            />
          </Tooltip>
          <Tooltip title="视频通话">
            <Button 
              type="text" 
              icon={<VideoCameraOutlined />}
              onClick={() => message.info('视频通话功能开发中')}
            />
          </Tooltip>
          <Tooltip title="语音通话">
            <Button 
              type="text" 
              icon={<PhoneOutlined />}
              onClick={() => message.info('语音通话功能开发中')}
            />
          </Tooltip>
          <Tooltip title="发送问卷">
            <Button 
              type="text" 
              icon={<FormOutlined />}
              onClick={() => message.info('问卷功能开发中')}
            />
          </Tooltip>
        </Space>
      </div>

      {/* 文字输入区 */}
      <div 
        style={{ 
          padding: '16px 24px',
          backgroundColor: 'white',
          borderTop: '1px solid #f0f0f0',
        }}
      >
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}>
          <TextArea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="输入消息..."
            autoSize={{ minRows: 1, maxRows: 4 }}
            style={{ flex: 1 }}
          />
          <Button 
            type="primary" 
            icon={<SendOutlined />}
            onClick={handleSend}
            disabled={!inputValue.trim()}
          >
            发送
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatDetailArea;
