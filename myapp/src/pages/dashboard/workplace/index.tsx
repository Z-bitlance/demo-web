import { PageContainer } from '@ant-design/pro-components';
import { useRequest } from '@umijs/max';
import { 
  Avatar, 
  Card, 
  Col, 
  Row, 
  Statistic, 
  Timeline,
  Progress,
  List,
  Tag,
  Space,
  Button,
  Alert
} from 'antd';
import { 
  UserOutlined,
  TeamOutlined,
  HeartOutlined,
  AlertOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  RightOutlined
} from '@ant-design/icons';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import type { FC } from 'react';
import type { CurrentUser } from './data.d';
import { queryActivities, queryProjectNotice } from './service';
import useStyles from './style.style';
import { useModel } from '@umijs/max';

dayjs.extend(relativeTime);

// 根据角色获取职称
const getRoleTitle = (role: string): string => {
  const roleMap: Record<string, string> = {
    '心内科': '主治医师',
    '心外科': '主任医师',
    '健康管理师': '健康管理师',
    '护理部': '护士长',
  };
  return roleMap[role] || '主治医师';
};

// 模拟今日待办数据
const mockTodoList = [
  {
    id: '1',
    patient: '王高南',
    type: '一级预警',
    description: '连续三夜睡眠心率异常',
    priority: 'high',
    time: '2小时前',
  },
  {
    id: '2', 
    patient: '李明华',
    type: '用药提醒',
    description: '阿司匹林服用依从性下降',
    priority: 'medium',
    time: '4小时前',
  },
  {
    id: '3',
    patient: '张晓红',
    type: '复诊提醒',
    description: '术后3个月复诊时间到期',
    priority: 'low',
    time: '1天前',
  },
];

// 模拟AI任务数据
const mockAITasks = {
  total: 156,
  completed: 142,
  pending: 14,
  abnormalDetected: 23,
  level1Abnormal: 8,
  level2Abnormal: 15,
  complianceWarnings: 12,
  dropoutRisk: 3,
};

const PageHeaderContent: FC<{
  currentUser: Partial<CurrentUser>;
}> = ({ currentUser }) => {
  const { styles } = useStyles();
  const loading = currentUser && Object.keys(currentUser).length;
  
  if (!loading) {
    return <div>加载中...</div>;
  }
  
  return (
    <div className={styles.pageHeaderContent}>
      <div className={styles.avatar}>
        <Avatar size="large" src={currentUser.avatar} icon={<UserOutlined />} />
      </div>
      <div className={styles.content}>
        <div className={styles.contentTitle}>
          早安，{currentUser.name || '李医生'}，祝你开心每一天！
        </div>
        <div>
          {currentUser.role ? `北京协和医院${currentUser.role} | ${getRoleTitle(currentUser.role)}` : '北京协和医院心内科 | 主治医师'}
        </div>
        <div style={{ marginTop: 8 }}>
          今日在管患者：<span style={{ color: '#1890ff', fontWeight: 'bold' }}>128人</span>
          ，待处理任务：<span style={{ color: '#fa541c', fontWeight: 'bold' }}>14项</span>
        </div>
      </div>
    </div>
  );
};

const Workplace: FC = () => {
  const { styles } = useStyles();
  const { initialState } = useModel('@@initialState');
  const currentUser = initialState?.currentUser;
  
  const { data: projectNotice, loading: projectLoading } = useRequest(queryProjectNotice);
  const { data: activities, loading: activitiesLoading } = useRequest(queryActivities);

  const renderActivities = () => {
    if (activitiesLoading) return null;
    
    return (
      <List<any>
        loading={activitiesLoading}
        renderItem={(item) => (
          <List.Item key={item.id}>
            <List.Item.Meta
              avatar={<Avatar src={item.user.avatar} />}
              title={
                <span>
                  <a className={styles.username}>{item.user.name}</a>
                  &nbsp;
                  <span className={styles.event}>{item.template}</span>
                </span>
              }
              description={
                <span className={styles.datetime} title={item.updatedAt}>
                  {dayjs(item.updatedAt).fromNow()}
                </span>
              }
            />
          </List.Item>
        )}
        dataSource={activities}
        size="small"
      />
    );
  };

  return (
    <PageContainer
      content={
        <PageHeaderContent
          currentUser={currentUser || {
            name: '李医生',
            avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
            title: '北京协和医院心内科 | 主治医师',
          }}
        />
      }
    >
      <Row gutter={24}>
        <Col xl={16} lg={24} md={24} sm={24} xs={24}>
          {/* AI任务总览 */}
          <Card
            className={styles.projectList}
            style={{ marginBottom: 24 }}
            title="AI任务总览"
            bordered={false}
            extra={<a href="/dashboard/analysis">查看详情</a>}
          >
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={8}>
                <Card size="small">
                  <Statistic
                    title="AI任务发送情况"
                    value={mockAITasks.completed}
                    suffix={`/ ${mockAITasks.total}`}
                    prefix={<CheckCircleOutlined />}
                    valueStyle={{ color: '#52c41a' }}
                  />
                  <Progress 
                    percent={Math.round((mockAITasks.completed / mockAITasks.total) * 100)} 
                    size="small" 
                    showInfo={false}
                    strokeColor="#52c41a"
                  />
                </Card>
              </Col>
              <Col xs={24} sm={8}>
                <Card size="small">
                  <Statistic
                    title="AI异常识别"
                    value={mockAITasks.abnormalDetected}
                    prefix={<AlertOutlined />}
                    valueStyle={{ color: '#fa541c' }}
                    suffix="例"
                  />
                  <div style={{ marginTop: 8 }}>
                    <Tag color="red">一级异常: {mockAITasks.level1Abnormal}</Tag>
                    <Tag color="orange">二级异常: {mockAITasks.level2Abnormal}</Tag>
                  </div>
                </Card>
              </Col>
              <Col xs={24} sm={8}>
                <Card size="small">
                  <Statistic
                    title="依从性预警"
                    value={mockAITasks.complianceWarnings}
                    prefix={<ExclamationCircleOutlined />}
                    valueStyle={{ color: '#faad14' }}
                    suffix="人"
                  />
                  <div style={{ marginTop: 8 }}>
                    <Tag color="volcano">脱落风险: {mockAITasks.dropoutRisk}人</Tag>
                  </div>
                </Card>
              </Col>
            </Row>
          </Card>

          {/* 今日待办 */}
          <Card
            className={styles.activeCard}
            title="今日待办"
            extra={<a href="/patient-management">查看全部</a>}
            bordered={false}
          >
            <List
              size="large"
              dataSource={mockTodoList}
              renderItem={(item) => (
                <List.Item
                  key={item.id}
                  actions={[
                    <Button type="link" icon={<RightOutlined />}>
                      处理
                    </Button>
                  ]}
                >
                  <List.Item.Meta
                    avatar={
                      <Avatar 
                        style={{ 
                          backgroundColor: item.priority === 'high' ? '#ff4d4f' : 
                                          item.priority === 'medium' ? '#faad14' : '#52c41a'
                        }}
                      >
                        {item.patient[0]}
                      </Avatar>
                    }
                    title={
                      <Space>
                        <span>{item.patient}</span>
                        <Tag color={
                          item.priority === 'high' ? 'red' : 
                          item.priority === 'medium' ? 'orange' : 'blue'
                        }>
                          {item.type}
                        </Tag>
                      </Space>
                    }
                    description={
                      <div>
                        <div>{item.description}</div>
                        <span style={{ color: '#999', fontSize: '12px' }}>{item.time}</span>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
        
        <Col xl={8} lg={24} md={24} sm={24} xs={24}>
          {/* 管理成效 */}
          <Card
            style={{ marginBottom: 24 }}
            title="管理成效"
            bordered={false}
          >
            <div style={{ marginBottom: 16 }}>
              <Statistic
                title="平均血压控制率"
                value={87.5}
                suffix="%"
                valueStyle={{ color: '#52c41a' }}
              />
              <Progress percent={87.5} size="small" showInfo={false} strokeColor="#52c41a" />
            </div>
            <div style={{ marginBottom: 16 }}>
              <Statistic
                title="用药依从性"
                value={92.3}
                suffix="%"
                valueStyle={{ color: '#1890ff' }}
              />
              <Progress percent={92.3} size="small" showInfo={false} strokeColor="#1890ff" />
            </div>
            <div>
              <Statistic
                title="再入院率降低"
                value={23.8}
                suffix="%"
                valueStyle={{ color: '#722ed1' }}
              />
              <Progress percent={23.8} size="small" showInfo={false} strokeColor="#722ed1" />
            </div>
          </Card>

          {/* 系统通知 */}
          <Card
            bodyStyle={{ paddingTop: 12, paddingBottom: 12 }}
            bordered={false}
            title="系统通知"
          >
            <div className={styles.members}>
              <Row gutter={48}>
                <Col span={24}>
                  <Timeline
                    size="small"
                    items={[
                      {
                        color: 'blue',
                        children: (
                          <div>
                            <div>系统升级完成</div>
                            <div style={{ fontSize: '12px', color: '#999' }}>2小时前</div>
                          </div>
                        ),
                      },
                      {
                        color: 'green',
                        children: (
                          <div>
                            <div>新增AI预警算法</div>
                            <div style={{ fontSize: '12px', color: '#999' }}>1天前</div>
                          </div>
                        ),
                      },
                      {
                        color: 'red',
                        children: (
                          <div>
                            <div>数据备份完成</div>
                            <div style={{ fontSize: '12px', color: '#999' }}>3天前</div>
                          </div>
                        ),
                      },
                    ]}
                  />
                </Col>
              </Row>
            </div>
          </Card>

          {/* 快速操作 */}
          <Card title="快速操作" bordered={false}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button type="primary" block icon={<UserOutlined />}>
                添加新患者
              </Button>
              <Button block icon={<TeamOutlined />}>
                患者分组管理
              </Button>
              <Button block icon={<HeartOutlined />}>
                生成康复方案
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>
    </PageContainer>
  );
};

export default Workplace;