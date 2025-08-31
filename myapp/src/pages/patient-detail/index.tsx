import { PageContainer } from '@ant-design/pro-components';
import { 
  Card, 
  Tabs, 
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
  Divider
} from 'antd';
import { 
  UserOutlined,
  HeartOutlined,
  AlertOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  MonitorOutlined,
  BookOutlined,
  MessageOutlined,
  ArrowLeftOutlined,
  EditOutlined,
  PlusOutlined
} from '@ant-design/icons';
import { useParams, useNavigate } from '@umijs/max';
import React, { useState } from 'react';

const { TabPane } = Tabs;

// 模拟患者详情数据
const mockPatientDetail = {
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

const PatientDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // 模拟根据ID获取患者数据
  const patient = mockPatientDetail;

  const getStatusColor = (status: string) => {
    const colors = {
      high: 'red',
      medium: 'orange',
      low: 'green',
      normal: 'blue',
    };
    return colors[status] || 'default';
  };

  const getStatusText = (status: string) => {
    const texts = {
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
      {/* 患者状态栏 */}
      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={8}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Avatar 
                size={64} 
                icon={<UserOutlined />}
                style={{ marginRight: 16 }}
              />
              <div>
                <h2 style={{ margin: 0 }}>{patient.name}</h2>
                <p style={{ margin: 0, color: '#666' }}>
                  {patient.age}岁 | {patient.gender} | {patient.phone}
                </p>
              </div>
            </div>
          </Col>
          <Col xs={24} sm={8}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <div>
                <Tag color="blue">{patient.department}</Tag>
                <Tag color={patient.status === 'active' ? 'green' : 'red'}>
                  {patient.status === 'active' ? '在管' : '暂停'}
                </Tag>
                <Tag color={getStatusColor(patient.riskLevel)}>
                  {patient.riskLevel === 'high' ? '高风险' : 
                   patient.riskLevel === 'medium' ? '中风险' : '低风险'}
                </Tag>
              </div>
              <div style={{ fontSize: '12px', color: '#666' }}>
                诊断：{patient.diagnosis}
              </div>
            </Space>
          </Col>
          <Col xs={24} sm={8}>
            <Row gutter={[8, 8]}>
              <Col span={12}>
                <Statistic
                  title="依从性"
                  value={patient.complianceRate}
                  suffix="%"
                  valueStyle={{ color: '#1890ff' }}
                />
              </Col>
              <Col span={12}>
                <Statistic
                  title="异常项"
                  value={patient.abnormalCount}
                  suffix="项"
                  valueStyle={{ color: '#fa541c' }}
                />
              </Col>
            </Row>
          </Col>
        </Row>
      </Card>

      {/* 异常告警 */}
      {patient.abnormalCount > 0 && (
        <Alert
          message={`发现 ${patient.abnormalCount} 项异常情况需要关注`}
          description="请及时查看健康监测数据并采取相应措施"
          type="warning"
          showIcon
          style={{ marginBottom: 16 }}
          action={
            <Button size="small" type="link">
              立即处理
            </Button>
          }
        />
      )}

      {/* 主要内容区域 */}
      <Tabs 
        activeKey={activeTab} 
        onChange={setActiveTab}
        items={[
          {
            key: 'overview',
            label: (
              <span>
                <FileTextOutlined />
                管理方案
              </span>
            ),
            children: (
              <Card>
                <Row gutter={[16, 16]}>
                  <Col xs={24} lg={16}>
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
                  
                  <Col xs={24} lg={8}>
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
                  </Col>
                </Row>
              </Card>
            ),
          },
          {
            key: 'health',
            label: (
              <span>
                <MonitorOutlined />
                健康监测
              </span>
            ),
            children: (
              <Card>
                <Row gutter={[16, 16]}>
                  <Col xs={24} md={12}>
                    <Card title="血压监测" size="small">
                      <Row gutter={[8, 8]}>
                        <Col span={12}>
                          <Statistic
                            title="收缩压"
                            value={patient.healthData.bloodPressure.systolic}
                            suffix="mmHg"
                            valueStyle={{ 
                              color: getStatusColor(patient.healthData.bloodPressure.status) 
                            }}
                          />
                        </Col>
                        <Col span={12}>
                          <Statistic
                            title="舒张压"
                            value={patient.healthData.bloodPressure.diastolic}
                            suffix="mmHg"
                            valueStyle={{ 
                              color: getStatusColor(patient.healthData.bloodPressure.status) 
                            }}
                          />
                        </Col>
                      </Row>
                      <Tag color={getStatusColor(patient.healthData.bloodPressure.status)}>
                        {getStatusText(patient.healthData.bloodPressure.status)}
                      </Tag>
                    </Card>
                  </Col>
                  
                  <Col xs={24} md={12}>
                    <Card title="心率监测" size="small">
                      <Statistic
                        title="静息心率"
                        value={patient.healthData.heartRate.value}
                        suffix="次/分"
                        valueStyle={{ 
                          color: getStatusColor(patient.healthData.heartRate.status) 
                        }}
                      />
                      <Tag color={getStatusColor(patient.healthData.heartRate.status)}>
                        {getStatusText(patient.healthData.heartRate.status)}
                      </Tag>
                    </Card>
                  </Col>
                  
                  <Col xs={24}>
                    <Card title="异常记录" size="small">
                      <Timeline
                        items={patient.abnormalRecords.map(record => ({
                          color: getStatusColor(record.level),
                          children: (
                            <div>
                              <div style={{ fontWeight: 'bold' }}>
                                {record.type}
                                <Tag 
                                  color={record.status === 'resolved' ? 'green' : 
                                        record.status === 'processing' ? 'orange' : 'red'}
                                  style={{ marginLeft: 8 }}
                                >
                                  {record.status === 'resolved' ? '已处理' : 
                                   record.status === 'processing' ? '处理中' : '待处理'}
                                </Tag>
                              </div>
                              <div style={{ color: '#666' }}>{record.description}</div>
                              <div style={{ fontSize: '12px', color: '#999' }}>
                                {record.time}
                              </div>
                            </div>
                          ),
                        }))}
                      />
                    </Card>
                  </Col>
                </Row>
              </Card>
            ),
          },
          {
            key: 'medical',
            label: (
              <span>
                <FileTextOutlined />
                医疗档案
              </span>
            ),
            children: (
              <Card>
                <Timeline
                  items={patient.medicalRecords.map(record => ({
                    children: (
                      <div>
                        <div style={{ fontWeight: 'bold' }}>
                          {record.type}
                        </div>
                        <div style={{ color: '#666' }}>{record.content}</div>
                        <div style={{ fontSize: '12px', color: '#999' }}>
                          {record.date}
                        </div>
                      </div>
                    ),
                  }))}
                />
              </Card>
            ),
          },
          {
            key: 'education',
            label: (
              <span>
                <BookOutlined />
                患者教育
              </span>
            ),
            children: (
              <Card>
                <Alert
                  message="患者教育功能开发中"
                  description="将包含教育内容推送、学习进度跟踪、知识库管理等功能"
                  type="info"
                  showIcon
                />
              </Card>
            ),
          },
        ]}
      />
    </PageContainer>
  );
};

export default PatientDetail;
