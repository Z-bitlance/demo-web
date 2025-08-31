import React, { useState } from 'react';
import { 
  Input, 
  List, 
  Avatar, 
  Badge, 
  Typography, 
  Space,
  Divider 
} from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { PatientMessage } from '../data';

const { Search } = Input;
const { Text } = Typography;

interface PatientMessageListProps {
  messages: PatientMessage[];
  selectedPatientId?: string;
  onSelectPatient: (patientId: string) => void;
}

const PatientMessageList: React.FC<PatientMessageListProps> = ({
  messages,
  selectedPatientId,
  onSelectPatient,
}) => {
  const [searchText, setSearchText] = useState('');

  const filteredMessages = messages.filter(message =>
    message.patientName.toLowerCase().includes(searchText.toLowerCase())
  );

  const renderMessageItem = (item: PatientMessage) => (
    <List.Item
      key={item.id}
      onClick={() => onSelectPatient(item.patientId)}
      style={{
        padding: '12px 16px',
        cursor: 'pointer',
        backgroundColor: selectedPatientId === item.patientId ? '#e6f7ff' : 'transparent',
        borderLeft: selectedPatientId === item.patientId ? '3px solid #1890ff' : '3px solid transparent',
        transition: 'all 0.2s',
      }}
      className="patient-message-item"
    >
      <List.Item.Meta
        avatar={
          <Badge 
            dot={item.status === 'online'} 
            color={item.status === 'online' ? 'green' : 'gray'}
            offset={[-8, 8]}
          >
            <Avatar 
              size={48} 
              src={item.avatar}
              style={{ flexShrink: 0 }}
            />
          </Badge>
        }
        title={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text 
              strong 
              ellipsis 
              style={{ 
                fontSize: '14px',
                maxWidth: '180px',
              }}
            >
              {item.patientName}
            </Text>
            {item.unreadCount > 0 && (
              <Badge 
                count={item.unreadCount} 
                size="small"
                style={{ backgroundColor: '#ff4d4f' }}
              />
            )}
          </div>
        }
        description={
          <div>
            <Text 
              type="secondary" 
              ellipsis 
              style={{ 
                fontSize: '12px',
                display: 'block',
                marginBottom: '4px',
                maxWidth: '200px',
              }}
            >
              {item.lastMessage}
            </Text>
            <Text 
              type="secondary" 
              style={{ fontSize: '11px' }}
            >
              {item.lastMessageTime}
            </Text>
          </div>
        }
      />
    </List.Item>
  );

  return (
    <div 
      style={{ 
        width: '320px',
        height: '100%',
        backgroundColor: '#fafafa',
        borderRight: '1px solid #f0f0f0',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* 头部标题 */}
      <div 
        style={{ 
          padding: '16px',
          backgroundColor: 'white',
          borderBottom: '1px solid #f0f0f0',
        }}
      >
        <Typography.Title level={5} style={{ margin: 0, marginBottom: '12px' }}>
          消息列表
        </Typography.Title>
        <Search
          placeholder="搜索患者"
          allowClear
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: '100%' }}
          prefix={<SearchOutlined />}
        />
      </div>

      {/* 消息列表 */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        <List
          dataSource={filteredMessages}
          renderItem={renderMessageItem}
          split={false}
          style={{ backgroundColor: 'white' }}
        />
      </div>

      {/* 底部统计信息 */}
      <div 
        style={{ 
          padding: '12px 16px',
          backgroundColor: 'white',
          borderTop: '1px solid #f0f0f0',
        }}
      >
        <Space split={<Divider type="vertical" />}>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            总计: {messages.length}人
          </Text>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            在线: {messages.filter(m => m.status === 'online').length}人
          </Text>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            未读: {messages.reduce((sum, m) => sum + m.unreadCount, 0)}条
          </Text>
        </Space>
      </div>

      <style jsx>{`
        .patient-message-item:hover {
          background-color: #f5f5f5 !important;
        }
      `}</style>
    </div>
  );
};

export default PatientMessageList;
