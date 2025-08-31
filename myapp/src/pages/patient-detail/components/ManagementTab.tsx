import React from 'react';
import { Card, Row, Col, Alert, List, Button, Space, Tag } from 'antd';

interface ManagementPlanItem {
  id: string;
  title: string;
  content: string;
  status: string;
}

interface Patient {
  managementPlan: {
    items: ManagementPlanItem[];
  };
}

interface ManagementTabProps {
  patient: Patient;
}

const ManagementTab: React.FC<ManagementTabProps> = ({ patient }) => {
  return (
    <Card>
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={24}>
          <Card title="AI助手提醒" size="small" style={{ marginBottom: 16 }}>
            <Alert
              message="患者连续3天夜间平均心率分别为90, 92, 95次/分，高于预警阈值"
              description="建议：1. 增加一次动态心电图监测；2. 调整晚间用药剂量；3. 推送睡眠管理教育文章"
              type="info"
              showIcon
            />
          </Card>

          <Card title="管理方案" size="small">
            <List
              dataSource={patient.managementPlan.items}
              renderItem={(item) => (
                <List.Item
                  actions={[
                    <Button size="small" type="link">
                      编辑
                    </Button>
                  ]}
                >
                  <List.Item.Meta
                    title={
                      <Space>
                        <span>{item.title}</span>
                        <Tag color={item.status === 'completed' ? 'green' : 'blue'}>
                          {item.status === 'completed' ? '已完成' : '进行中'}
                        </Tag>
                      </Space>
                    }
                    description={item.content}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* <Col xs={24} lg={8}>
          <Card title="快速操作" size="small">
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button type="primary" block>
                更新管理方案
              </Button>
              <Button block>
                发送教育内容
              </Button>
              <Button block>
                预约复诊
              </Button>
              <Button block>
                导出报告
              </Button>
            </Space>
          </Card>
        </Col> */}
      </Row>
    </Card>
  );
};

export default ManagementTab;
