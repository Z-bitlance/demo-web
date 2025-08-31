import { Select, Dropdown, Badge, Card, List, Avatar } from 'antd';
import { BankOutlined, BellOutlined } from '@ant-design/icons';
import React from 'react';
import { systemNotifications } from '@/pages/dashboard/workplace/mock';

const { Option } = Select;

export const InstitutionSelector: React.FC = () => {
  return (
    <Select
      defaultValue="hospital1"
      style={{ width: 200 }}
      placeholder="选择医疗机构"
      prefix={<BankOutlined />}
    >
      <Option value="hospital1">北京协和医院</Option>
      <Option value="hospital2">北京大学第一医院</Option>
      <Option value="hospital3">清华大学附属北京清华长庚医院</Option>
      <Option value="hospital4">首都医科大学附属北京天坛医院</Option>
    </Select>
  );
};

export const RightContent: React.FC = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
      <Dropdown
        placement="bottomRight"
        trigger={['click']}
        dropdownRender={() => (
          <Card 
            title="系统通知" 
            style={{ width: 350, maxHeight: 400, overflow: 'auto' }}
            extra={<a href="#">查看全部</a>}
          >
            <List
              size="small"
              dataSource={systemNotifications}
              renderItem={(item) => (
                <List.Item style={{ opacity: item.read ? 0.6 : 1 }}>
                  <List.Item.Meta
                    avatar={
                      <Badge dot={!item.read}>
                        <Avatar size="small" style={{ backgroundColor: item.type === 'success' ? '#52c41a' : item.type === 'warning' ? '#faad14' : '#1890ff' }}>
                          {item.title[0]}
                        </Avatar>
                      </Badge>
                    }
                    title={<span style={{ fontSize: 14 }}>{item.title}</span>}
                    description={<span style={{ color: '#999', fontSize: 12 }}>{item.time}</span>}
                  />
                </List.Item>
              )}
            />
          </Card>
        )}
      >
        <Badge count={systemNotifications.filter(n => !n.read).length} size="small">
          <BellOutlined style={{ fontSize: 18, cursor: 'pointer' }} />
        </Badge>
      </Dropdown>
      <InstitutionSelector />
    </div>
  );
};
