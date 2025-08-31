import React from 'react';
import { Card, Button, Row, Col, Space } from 'antd';
import {
  FileTextOutlined,
  MonitorOutlined,
  BookOutlined
} from '@ant-design/icons';
import ManagementTab from './ManagementTab';
import HealthTab from './HealthTab';
import MedicalTab from './MedicalTab';
import EducationTab from './EducationTab';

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
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      {/* 选项按钮组 */}
      <Card size="small" style={{ marginBottom: 16, flexShrink: 0 }}>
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
                  gap: '4px'
                }}
              >
                <span style={{ fontSize: '12px' }}>{tab.label}</span>
              </Button>
            </Col>
          ))}
        </Row>
      </Card>

      {/* 内容区域 - 带滚动条 */}
      <div style={{
        flex: 1,
        overflow: 'auto',
        padding: '0 2px'
      }}>
        {currentTab?.content}
      </div>
    </div>
  );
};

export default PatientContentTabs;
