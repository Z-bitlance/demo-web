import React from 'react';
import { Card, Button, Row, Col, Space, Typography } from 'antd';

const { Text } = Typography;
import {
  FileTextOutlined,
  MonitorOutlined,
  BookOutlined
} from '@ant-design/icons';
import ManagementTab from '../../patient-detail/components/ManagementTab';
import HealthTab from '../../patient-detail/components/HealthTab';
import MedicalTab from '../../patient-detail/components/MedicalTab';
import EducationTab from '../../patient-detail/components/EducationTab';

interface Patient {
  id: string;
  name: string;
  managementPlan: {
    items: Array<{
      id: string;
      title: string;
      content: string;
      status: string;
    }>;
  };
  healthData: {
    bloodPressure: { systolic: number; diastolic: number; status: string };
    heartRate: { value: number; status: string };
  };
  abnormalRecords: Array<{
    id: string;
    type: string;
    description: string;
    level: string;
    time: string;
    status: string;
  }>;
  medicalRecords: Array<{
    id: string;
    type: string;
    date: string;
    content: string;
  }>;
}

interface PatientContentTabsProps {
  patient: Patient;
  getStatusColor: (status: string) => string;
  getStatusText: (status: string) => string;
}

const PatientContentTabs: React.FC<PatientContentTabsProps> = ({
  patient,
  getStatusColor,
  getStatusText
}) => {
  const [activeTab, setActiveTab] = React.useState('overview');

  const tabItems = [
    {
      key: 'overview',
      label: '管理方案',
      icon: <FileTextOutlined />,
      content: <ManagementTab patient={patient} />
    },
    {
      key: 'health',
      label: '健康监测',
      icon: <MonitorOutlined />,
      content: (
        <HealthTab
          patient={patient}
          getStatusColor={getStatusColor}
          getStatusText={getStatusText}
        />
      )
    },
    {
      key: 'medical',
      label: '医疗档案',
      icon: <FileTextOutlined />,
      content: <MedicalTab patient={patient} />
    },
    {
      key: 'education',
      label: '患者教育',
      icon: <BookOutlined />,
      content: <EducationTab />
    }
  ];

  const currentTab = tabItems.find(tab => tab.key === activeTab);

  return (
    <div style={{
      height: '100%',
      width: '30%',


      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#fafafa',
      borderLeft: '1px solid #f0f0f0'
    }}>
      {/* 头部标题 */}
      <div style={{
        padding: '16px',
        backgroundColor: 'white',
        borderBottom: '1px solid #f0f0f0',
        borderTop: '1px solid #f0f0f0'
      }}>
        <Typography.Title level={5} style={{ margin: 0 }}>
          患者详情
        </Typography.Title>
      </div>

      {/* 选项按钮组 */}
      <div style={{
        padding: '16px',
        backgroundColor: 'white',
        borderBottom: '1px solid #f0f0f0'
      }}>
        <Row gutter={[8, 8]}>
          {tabItems.map(tab => (
            <Col key={tab.key} xs={12} sm={6}>
              <Button
                type={activeTab === tab.key ? 'primary' : 'default'}
                icon={tab.icon}
                block
                onClick={() => setActiveTab(tab.key)}
                style={{
                  height: 'auto',
                  padding: '12px 8px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  borderRadius: '6px'
                }}
              >
                <span style={{ fontSize: '12px' }}>{tab.label}</span>
              </Button>
            </Col>
          ))}
        </Row>
      </div>

      {/* 内容区域 - 带滚动条 */}
      <div style={{
        flex: 1,
        overflow: 'auto',
        backgroundColor: 'white',
        borderBottom: '1px solid #f0f0f0'
      }}>
        <div style={{ padding: '16px' }}>
          {currentTab?.content}
        </div>
      </div>

      {/* 底部信息 */}
      <div style={{
        padding: '12px 16px',
        backgroundColor: 'white',
        borderTop: '1px solid #f0f0f0'
      }}>
        <Text type="secondary" style={{ fontSize: '12px' }}>
          最后更新: {new Date().toLocaleString('zh-CN')}
        </Text>
      </div>
    </div>
  );
};

export default PatientContentTabs;
