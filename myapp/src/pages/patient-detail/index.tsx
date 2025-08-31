import { PageContainer } from '@ant-design/pro-components';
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
  Alert,
  Progress,
  List,
  Timeline,
  Divider,
  Input
} from 'antd';
import {
  UserOutlined,
  HeartOutlined,
  AlertOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  MessageOutlined,
  ArrowLeftOutlined,
  EditOutlined,
  PlusOutlined
} from '@ant-design/icons';
import { useParams, useNavigate } from '@umijs/max';
import React, { useState } from 'react';
import PatientContentTabs from '../patient-management/components/PatientContentTabs';
import PatientInfoAndChat from './components/PatientInfoAndChat';
import { Patient } from './types';



// 模拟患者详情数据
const patient = {
  id: '1',
  name: '王高南',
  age: 58,
  gender: '男',
  phone: '138****1234',
  department: '心内科',
  status: 'active',
  riskLevel: 'high',
  diagnosis: '冠心病 PCI术后',
  admissionDate: '2024-09-15',
  dischargeDate: '2024-09-20',
  lastVisit: '2024-12-15',
  nextVisit: '2024-12-25',
  abnormalCount: 3,
  complianceRate: 85,
  // 健康监测数据
  healthData: {
    bloodPressure: { systolic: 145, diastolic: 95, status: 'high' },
    heartRate: { value: 92, status: 'normal' },
    bloodSugar: { value: 6.8, status: 'high' },
    weight: { value: 75.2, status: 'normal' },
    sleepHours: { value: 6.5, status: 'low' },
  },
  // 异常记录
  abnormalRecords: [
    {
      id: '1',
      type: '血压异常',
      description: '连续3天血压高于140/90mmHg',
      level: 'high',
      time: '2024-12-18 08:30',
      status: 'unhandled',
    },
    {
      id: '2',
      type: '心率异常',
      description: '夜间心率持续偏高',
      level: 'medium',
      time: '2024-12-17 22:15',
      status: 'processing',
    },
    {
      id: '3',
      type: '用药依从性',
      description: '阿司匹林服用依从性下降',
      level: 'low',
      time: '2024-12-16 14:20',
      status: 'resolved',
    },
  ],
  // 管理方案
  managementPlan: {
    status: 'active',
    lastUpdated: '2024-12-10',
    items: [
      {
        id: '1',
        title: '血压管理',
        content: '每日监测血压，控制在140/90mmHg以下',
        status: 'ongoing',
      },
      {
        id: '2',
        title: '用药指导',
        content: '按时服用阿司匹林、他汀类药物',
        status: 'ongoing',
      },
      {
        id: '3',
        title: '运动康复',
        content: '每周进行3-4次有氧运动，每次30分钟',
        status: 'completed',
      },
    ],
  },
  // 医疗档案
  medicalRecords: [
    {
      id: '1',
      type: '入院记录',
      date: '2024-09-15',
      content: '患者因胸痛入院，诊断为急性心肌梗死',
    },
    {
      id: '2',
      type: '手术记录',
      date: '2024-09-16',
      content: '行PCI手术，植入支架2枚',
    },
    {
      id: '3',
      type: '出院记录',
      date: '2024-09-20',
      content: '病情稳定，出院继续康复治疗',
    },
  ],
};

const defaultMessages = [
  {
    id: 'm1',
    role: 'assistant',
    name: 'AI助手',
    content: '医生您好，患者最近血压波动较大，早上测量收缩压145，舒张压95，今日晨心稍急。',
    time: '2024年12月15日 10:30'
  },
  {
    id: 'm2',
    role: 'assistant',
    name: 'AI助手',
    content: '建议您：1. 继续保持规律测压，注意晨起测量值；2. 控制饮食清淡少盐少油；3. 保持适度运动；4. 必要时调整用药剂量。',
    time: '10:31'
  },
  {
    id: 'm3',
    role: 'doctor',
    name: '主治医生',
    content: '您好，根据您的监测数据建议：1. 继续保持规律用药；2. 注意监测晨间血压；3. 预约动态血压监测；4. 保持适度运动。我们可以先预约一次随访计划。',
    time: '10:32'
  }
];

const PatientDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<Array<{
    id: string;
    role: 'doctor' | 'patient' | 'assistant';
    name: string;
    content: string;
    time: string;
  }>>([
    {
      id: 'm1',
      role: 'assistant',
      name: 'AI助手',
      content: '医生您好，患者最近血压波动较大，早上测量收缩压145，舒张压95，今日晨心稍急。',
      time: '2024年12月15日 10:30'
    },
    {
      id: 'm2',
      role: 'assistant',
      name: 'AI助手',
      content: '建议您：1. 继续保持规律测压，注意晨起测量值；2. 控制饮食清淡少盐少油；3. 保持适度运动；4. 必要时调整用药剂量。',
      time: '10:31'
    },
    {
      id: 'm3',
      role: 'doctor',
      name: '主治医生',
      content: '您好，根据您的监测数据建议：1. 继续保持规律用药；2. 注意监测晨间血压；3. 预约动态血压监测；4. 保持适度运动。我们可以先预约一次随访计划。',
      time: '10:32'
    }
  ]);

  // 模拟根据ID获取患者数据
  const patient = mockPatientDetail;

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      high: 'red',
      medium: 'orange',
      low: 'green',
      normal: 'blue',
    };
    return colors[status] || 'default';
  };

  const getStatusText = (status: string) => {
    const texts: Record<string, string> = {
      high: '异常',
      medium: '偏高',
      low: '偏低',
      normal: '正常',
    };
    return texts[status] || '未知';
  };

  return (
    <PageContainer
      title={
        <Space>
          <Button 
            icon={<ArrowLeftOutlined />} 
            onClick={() => navigate('/patient-management')}
            type="link"
          >
            返回列表
          </Button>
          <span>患者详情</span>
        </Space>
      }
      subTitle={`${patient.name} | ${patient.age}岁 | ${patient.gender} | ${patient.department}`}
      extra={
        <Space>
          <Button icon={<MessageOutlined />}>
            发送消息
          </Button>
          <Button icon={<EditOutlined />}>
            编辑信息
          </Button>
          <Button type="primary" icon={<PlusOutlined />}>
            生成方案
          </Button>
        </Space>
      }
    >
      <Row gutter={16} style={{ height: 'calc(100vh - 200px)' }}>
        <Col span={17} style={{
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <div style={{
            width: '100%',
            height: '100%',
            maxWidth: '1200px' // 限制最大宽度，保持合理的显示比例
          }}>
            <PatientInfoAndChat
              patient={patient}
              getStatusColor={getStatusColor}
              getStatusText={getStatusText}
              initialMessages={defaultMessages}
            />
          </div>
        </Col>
        <Col span={7} style={{ height: '100%' }}>
          <PatientContentTabs
            patient={patient}
            getStatusColor={getStatusColor}
            getStatusText={getStatusText}
          />
        </Col>
      </Row>
    </PageContainer>
  );
};

export default PatientDetail;
