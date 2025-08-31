import { PageContainer } from '@ant-design/pro-components';
import { 
  Card, 
  Table, 
  Input, 
  Button, 
  Space, 
  Tag, 
  Avatar, 
  Row, 
  Col, 
  Statistic,
  Select,
  DatePicker,
  Tooltip
} from 'antd';
import { 
  SearchOutlined, 
  PlusOutlined, 
  FilterOutlined,
  UserOutlined,
  HeartOutlined,
  AlertOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined
} from '@ant-design/icons';
import { useNavigate } from '@umijs/max';
import React, { useState } from 'react';

const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;

// 模拟患者数据
const mockPatients = [
  {
    id: '1',
    name: '王高南',
    age: 58,
    gender: '男',
    phone: '138****1234',
    department: '心内科',
    status: 'active',
    riskLevel: 'high',
    lastVisit: '2024-12-15',
    nextVisit: '2024-12-25',
    patientCount: 1256,
    abnormalCount: 3,
    complianceRate: 85,
  },
  {
    id: '2',
    name: '李明华',
    age: 62,
    gender: '女',
    phone: '139****5678',
    department: '心内科',
    status: 'active',
    riskLevel: 'medium',
    lastVisit: '2024-12-10',
    nextVisit: '2024-12-20',
    patientCount: 987,
    abnormalCount: 1,
    complianceRate: 92,
  },
  {
    id: '3',
    name: '张晓红',
    age: 45,
    gender: '女',
    phone: '137****9012',
    department: '心内科',
    status: 'active',
    riskLevel: 'low',
    lastVisit: '2024-12-08',
    nextVisit: '2024-12-18',
    patientCount: 756,
    abnormalCount: 0,
    complianceRate: 95,
  },
  {
    id: '4',
    name: '刘建国',
    age: 67,
    gender: '男',
    phone: '136****3456',
    department: '心内科',
    status: 'inactive',
    riskLevel: 'high',
    lastVisit: '2024-11-20',
    nextVisit: '2024-12-30',
    patientCount: 623,
    abnormalCount: 2,
    complianceRate: 78,
  },
];

const PatientManagement: React.FC = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedRiskLevel, setSelectedRiskLevel] = useState<string>('all');

  // 统计数据
  const stats = {
    totalPatients: mockPatients.length,
    activePatients: mockPatients.filter(p => p.status === 'active').length,
    highRiskPatients: mockPatients.filter(p => p.riskLevel === 'high').length,
    needAttention: mockPatients.filter(p => p.abnormalCount > 0).length,
  };

  // 表格列配置
  const columns = [
    {
      title: '患者信息',
      key: 'patient',
      render: (_, record: any) => (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Avatar 
            size={40} 
            icon={<UserOutlined />}
            style={{ marginRight: 12 }}
          />
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '14px' }}>
              {record.name}
            </div>
            <div style={{ color: '#666', fontSize: '12px' }}>
              {record.age}岁 | {record.gender} | {record.phone}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: '科室',
      dataIndex: 'department',
      key: 'department',
      render: (text: string) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'green' : 'red'}>
          {status === 'active' ? '在管' : '暂停'}
        </Tag>
      ),
    },
    {
      title: '风险等级',
      dataIndex: 'riskLevel',
      key: 'riskLevel',
      render: (level: string) => {
        const colors = {
          high: 'red',
          medium: 'orange',
          low: 'green',
        };
        const texts = {
          high: '高风险',
          medium: '中风险',
          low: '低风险',
        };
        return <Tag color={colors[level]}>{texts[level]}</Tag>;
      },
    },
    {
      title: '异常情况',
      key: 'abnormal',
      render: (_, record: any) => (
        <div>
          {record.abnormalCount > 0 ? (
            <Tag color="red" icon={<AlertOutlined />}>
              {record.abnormalCount}项异常
            </Tag>
          ) : (
            <Tag color="green" icon={<CheckCircleOutlined />}>
              正常
            </Tag>
          )}
        </div>
      ),
    },
    {
      title: '依从性',
      key: 'compliance',
      render: (_, record: any) => (
        <div>
          <div style={{ fontWeight: 'bold', color: '#1890ff' }}>
            {record.complianceRate}%
          </div>
          <div style={{ fontSize: '12px', color: '#666' }}>
            {record.complianceRate >= 90 ? '优秀' : 
             record.complianceRate >= 80 ? '良好' : '需关注'}
          </div>
        </div>
      ),
    },
    {
      title: '下次复诊',
      key: 'nextVisit',
      render: (_, record: any) => {
        const daysUntil = Math.ceil((new Date(record.nextVisit).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
        return (
          <div>
            <div style={{ fontWeight: 'bold' }}>
              {record.nextVisit}
            </div>
            <div style={{ fontSize: '12px', color: daysUntil <= 7 ? '#fa541c' : '#666' }}>
              {daysUntil > 0 ? `${daysUntil}天后` : '已到期'}
            </div>
          </div>
        );
      },
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record: any) => (
        <Space size="small">
          <Button 
            type="primary" 
            size="small"
            onClick={() => navigate(`/patient-management/${record.id}`)}
          >
            查看详情
          </Button>
          <Button size="small">
            沟通
          </Button>
        </Space>
      ),
    },
  ];

  // 筛选数据
  const filteredPatients = mockPatients.filter(patient => {
    const matchesSearch = patient.name.includes(searchText) || 
                         patient.phone.includes(searchText);
    const matchesStatus = selectedStatus === 'all' || patient.status === selectedStatus;
    const matchesRisk = selectedRiskLevel === 'all' || patient.riskLevel === selectedRiskLevel;
    
    return matchesSearch && matchesStatus && matchesRisk;
  });

  return (
    <PageContainer
      title="患者管理"
      subTitle="数字健康系统 - 患者管理"
      extra={
        <Space>
          <Button type="primary" icon={<PlusOutlined />}>
            添加患者
          </Button>
        </Space>
      }
    >
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* 统计卡片 */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="在管患者总数"
                value={stats.totalPatients}
                prefix={<UserOutlined />}
                valueStyle={{ color: '#1890ff' }}
                suffix="人"
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="活跃患者"
                value={stats.activePatients}
                prefix={<HeartOutlined />}
                valueStyle={{ color: '#52c41a' }}
                suffix="人"
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="高风险患者"
                value={stats.highRiskPatients}
                prefix={<AlertOutlined />}
                valueStyle={{ color: '#fa541c' }}
                suffix="人"
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="需关注患者"
                value={stats.needAttention}
                prefix={<ClockCircleOutlined />}
                valueStyle={{ color: '#fa8c16' }}
                suffix="人"
              />
            </Card>
          </Col>
        </Row>

        {/* 搜索和筛选 */}
        <Card>
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} sm={8}>
              <Search
                placeholder="搜索患者姓名或手机号"
                allowClear
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                style={{ width: '100%' }}
              />
            </Col>
            <Col xs={24} sm={4}>
              <Select
                placeholder="状态筛选"
                value={selectedStatus}
                onChange={setSelectedStatus}
                style={{ width: '100%' }}
              >
                <Option value="all">全部状态</Option>
                <Option value="active">在管</Option>
                <Option value="inactive">暂停</Option>
              </Select>
            </Col>
            <Col xs={24} sm={4}>
              <Select
                placeholder="风险等级"
                value={selectedRiskLevel}
                onChange={setSelectedRiskLevel}
                style={{ width: '100%' }}
              >
                <Option value="all">全部等级</Option>
                <Option value="high">高风险</Option>
                <Option value="medium">中风险</Option>
                <Option value="low">低风险</Option>
              </Select>
            </Col>
            <Col xs={24} sm={4}>
              <RangePicker 
                placeholder={['开始日期', '结束日期']}
                style={{ width: '100%' }}
              />
            </Col>
            <Col xs={24} sm={4}>
              <Button icon={<FilterOutlined />}>
                更多筛选
              </Button>
            </Col>
          </Row>
        </Card>

        {/* 患者列表 */}
        <Card title={`患者列表 (${filteredPatients.length}人)`}>
          <Table
            columns={columns}
            dataSource={filteredPatients}
            rowKey="id"
            pagination={{
              total: filteredPatients.length,
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) => 
                `第 ${range[0]}-${range[1]} 条/总共 ${total} 条`,
            }}
            scroll={{ x: 1200 }}
          />
        </Card>
      </Space>
    </PageContainer>
  );
};

export default PatientManagement;
