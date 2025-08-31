import { PageContainer } from '@ant-design/pro-components';
import { useRequest, history } from '@umijs/max';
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
  Alert,
  Select,
  DatePicker,
  Dropdown,
  Badge
} from 'antd';
import { 
  UserOutlined,
  TeamOutlined,
  HeartOutlined,
  AlertOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  RightOutlined,
  FilterOutlined,
  BellOutlined
} from '@ant-design/icons';
import { Pie, Line } from '@ant-design/charts';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import type { FC } from 'react';
import type { CurrentUser } from './data.d';
import { queryActivities, queryProjectNotice } from './service';
import useStyles from './style.style';
import { useModel } from '@umijs/max';
import { aiTaskData, todayTodoData, bloodSugarTrendData, institutionFilterData, systemNotifications } from './mock';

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

  // 处理待办事项
  const handleTodoAction = (patientId: string) => {
    history.push(`/patient-management/${patientId}`);
  };

  // 准备环状图数据
  const taskSendingPieData = [
    { type: '已完成', value: aiTaskData.taskSending.completed },
    { type: '未完成', value: aiTaskData.taskSending.pending },
  ];

  const abnormalDetectionPieData = [
    { type: '一级异常', value: aiTaskData.abnormalDetection.level1Abnormal },
    { type: '二级异常', value: aiTaskData.abnormalDetection.level2Abnormal },
    { type: '正常', value: aiTaskData.abnormalDetection.normal },
  ];

  const complianceWarningPieData = [
    { type: '高风险', value: aiTaskData.complianceWarning.highRisk },
    { type: '中风险', value: aiTaskData.complianceWarning.mediumRisk },
    { type: '低风险', value: aiTaskData.complianceWarning.lowRisk },
  ];

  // 基础环状图配置
  const basePieConfig = {
    angleField: 'value',
    colorField: 'type',
    radius: 0.8,
    innerRadius: 0.6,
    label: {
      type: 'inner',
      offset: '-30%',
      content: ({ percent }: any) => `${(percent * 100).toFixed(0)}%`,
      style: {
        fontSize: 14,
        textAlign: 'center',
      },
    },
    interactions: [{ type: 'element-active' }],
    legend: {
      position: 'bottom' as const,
    },
    height: 200,
  };

  // AI任务发送情况图表配置
  const taskSendingConfig = {
    ...basePieConfig,
    tooltip: {
      formatter: (datum: any) => {
        return {
          name: datum.type,
          value: `${datum.value}`,
        };
      },
    },
  };

  // AI异常识别情况图表配置
  const abnormalDetectionConfig = {
    ...basePieConfig,
    tooltip: {
      formatter: (datum: any) => {
        return {
          name: datum.type,
          value: `${datum.value}例`,
        };
      },
    },
  };

  // AI依从性预警情况图表配置
  const complianceWarningConfig = {
    ...basePieConfig,
    tooltip: {
      formatter: (datum: any) => {
        return {
          name: datum.type,
          value: `${datum.value}人`,
        };
      },
    },
  };

  return (
    <PageContainer
      content={
        <PageHeaderContent
          currentUser={(currentUser || {
            name: '李医生',
            avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
            title: '北京协和医院心内科 | 主治医师',
          }) as Partial<CurrentUser>}
        />
      }
    >
      {/* 机构筛选栏 */}
      <Card style={{ marginBottom: 24 }} bodyStyle={{ padding: '16px 24px' }}>
        <Row align="middle" justify="space-between">
          <Col>
            <Space size="large">
              <span style={{ fontSize: '16px', fontWeight: 'bold' }}>
                {institutionFilterData.currentInstitution}
              </span>
            </Space>
          </Col>
          <Col>
            <Space size="middle">
              <span>项目：{institutionFilterData.project}</span>
              <span>运行时间：{institutionFilterData.timeRange}</span>
              <span>项目总人数：<strong>{institutionFilterData.totalPatients}人</strong></span>
              <span>研究组人数：<strong>{institutionFilterData.researchGroups}人</strong></span>
              <Button icon={<FilterOutlined />} type="link">筛选</Button>
            </Space>
          </Col>
        </Row>
      </Card>

      <Row gutter={24}>
        <Col xl={16} lg={24} md={24} sm={24} xs={24}>
          {/* 任务运行模块 */}
          <Card
            style={{ marginBottom: 24 }}
            title="任务运行"
            bordered={false}
            extra={<a href="/dashboard/analysis">查看详情</a>}
          >
            <Row gutter={[24, 24]}>
              <Col xs={24} sm={8}>
                <Card size="small" style={{ textAlign: 'center' }}>
                  <h4 style={{ marginBottom: 16 }}>AI任务发送情况</h4>
                  <Pie 
                    {...taskSendingConfig} 
                    data={taskSendingPieData}
                    color={['#52c41a', '#ff7875']}
                  />
                  <div style={{ marginTop: 16 }}>
                    <Statistic
                      value={aiTaskData.taskSending.completionRate}
                      suffix="%"
                      valueStyle={{ color: '#52c41a', fontSize: '20px' }}
                    />
                    <div style={{ color: '#666', fontSize: '12px' }}>
                      完成率 ({aiTaskData.taskSending.completed}/{aiTaskData.taskSending.total})
                    </div>
                  </div>
                </Card>
              </Col>
              <Col xs={24} sm={8}>
                <Card size="small" style={{ textAlign: 'center' }}>
                  <h4 style={{ marginBottom: 16 }}>AI异常识别情况</h4>
                  <Pie 
                    {...abnormalDetectionConfig} 
                    data={abnormalDetectionPieData}
                    color={['#ff4d4f', '#faad14', '#52c41a']}
                  />
                  <div style={{ marginTop: 16 }}>
                    <Statistic
                      value={aiTaskData.abnormalDetection.level1Abnormal + aiTaskData.abnormalDetection.level2Abnormal}
                      suffix="例"
                      valueStyle={{ color: '#fa541c', fontSize: '20px' }}
                    />
                    <div style={{ color: '#666', fontSize: '12px' }}>
                      异常检出 (总计{aiTaskData.abnormalDetection.total}例)
                    </div>
                  </div>
                </Card>
              </Col>
              <Col xs={24} sm={8}>
                <Card size="small" style={{ textAlign: 'center' }}>
                  <h4 style={{ marginBottom: 16 }}>AI依从性预警情况</h4>
                  <Pie 
                    {...complianceWarningConfig} 
                    data={complianceWarningPieData}
                    color={['#ff4d4f', '#faad14', '#52c41a']}
                  />
                  <div style={{ marginTop: 16 }}>
                    <Statistic
                      value={aiTaskData.complianceWarning.highRisk + aiTaskData.complianceWarning.mediumRisk}
                      suffix="人"
                      valueStyle={{ color: '#faad14', fontSize: '20px' }}
                    />
                    <div style={{ color: '#666', fontSize: '12px' }}>
                      预警人数 (总计{aiTaskData.complianceWarning.total}人)
                    </div>
                  </div>
                </Card>
              </Col>
            </Row>
          </Card>

          {/* 管理成效 */}
          <Card
            title="管理成效"
            bordered={false}
          >
            <div style={{ marginBottom: 24 }}>
              <h4 style={{ marginBottom: 16 }}>平均空腹血糖趋势</h4>
              <Line
                data={bloodSugarTrendData}
                xField="date"
                yField="value"
                height={200}
                smooth={true}
                color="#1890ff"
                point={{
                  size: 3,
                  shape: 'circle',
                }}
                xAxis={{
                  type: 'time',
                  tickCount: 5,
                }}
                yAxis={{
                  title: {
                    text: '血糖值 (mmol/L)',
                  },
                  min: 5.5,
                  max: 7.5,
                }}
                tooltip={{
                  formatter: (datum: any) => {
                    return {
                      name: datum.date,
                      value: `${datum.value}`,
                    };
                  },
                }}
              />
            </div>
            
            <Row gutter={16}>
              <Col span={8}>
                <div style={{ textAlign: 'center' }}>
                  <Statistic
                    title="平均血压控制率"
                    value={87.5}
                    suffix="%"
                    valueStyle={{ color: '#52c41a' }}
                  />
                  <Progress percent={87.5} size="small" showInfo={false} strokeColor="#52c41a" />
                </div>
              </Col>
              <Col span={8}>
                <div style={{ textAlign: 'center' }}>
                  <Statistic
                    title="用药依从性"
                    value={92.3}
                    suffix="%"
                    valueStyle={{ color: '#1890ff' }}
                  />
                  <Progress percent={92.3} size="small" showInfo={false} strokeColor="#1890ff" />
                </div>
              </Col>
              <Col span={8}>
                <div style={{ textAlign: 'center' }}>
                  <Statistic
                    title="再入院率降低"
                    value={23.8}
                    suffix="%"
                    valueStyle={{ color: '#722ed1' }}
                  />
                  <Progress percent={23.8} size="small" showInfo={false} strokeColor="#722ed1" />
                </div>
              </Col>
            </Row>
          </Card>
        </Col>
        
        <Col xl={8} lg={24} md={24} sm={24} xs={24} style={{ minWidth: '350px' }}>
          {/* 今日待办 */}
          <Card
            title="今日待办"
            extra={<a href="/patient-management">查看全部</a>}
            bordered={false}
            style={{ height: 'fit-content', minWidth: '320px' }}
          >
            <List
              size="large"
              dataSource={todayTodoData}
              renderItem={(item) => (
                <List.Item
                  key={item.id}
                  style={{ 
                    minWidth: '280px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 0'
                  }}
                >
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    flex: 1,
                    minWidth: 0 // 允许内容收缩
                  }}>
                    <Avatar 
                      style={{ 
                        backgroundColor: item.priority === 'high' ? '#ff4d4f' : 
                                        item.priority === 'medium' ? '#faad14' : '#52c41a',
                        marginRight: '12px',
                        flexShrink: 0 // 头像不收缩
                      }}
                    >
                      {item.patientName[0]}
                    </Avatar>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        flexWrap: 'nowrap',
                        marginBottom: '4px'
                      }}>
                        <span style={{ 
                          fontWeight: 'bold', 
                          whiteSpace: 'nowrap',
                          marginRight: '8px'
                        }}>
                          {item.patientName}
                        </span>
                        <Tag color="blue" style={{ 
                          whiteSpace: 'nowrap',
                          marginRight: '4px'
                        }}>
                          {item.group}
                        </Tag>
                        <Tag 
                          color={
                            item.priority === 'high' ? 'red' : 
                            item.priority === 'medium' ? 'orange' : 'green'
                          }
                          style={{ whiteSpace: 'nowrap' }}
                        >
                          {item.abnormalType}
                        </Tag>
                      </div>
                      <div>
                        <span style={{ color: '#999', fontSize: '12px' }}>{item.time}</span>
                      </div>
                    </div>
                  </div>
                  <Button 
                    type="primary" 
                    size="small"
                    onClick={() => handleTodoAction(item.patientId)}
                    style={{ 
                      whiteSpace: 'nowrap',
                      marginLeft: '12px',
                      flexShrink: 0 // 按钮不收缩
                    }}
                  >
                    处理
                  </Button>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </PageContainer>
  );
};

export default Workplace;