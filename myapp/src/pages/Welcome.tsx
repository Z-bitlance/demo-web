import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Card, theme, Row, Col, Statistic, Timeline } from 'antd';
import { 
  HeartOutlined, 
  TeamOutlined, 
  MonitorOutlined, 
  BookOutlined,
  BankOutlined,
  CheckCircleOutlined 
} from '@ant-design/icons';
import React from 'react';

/**
 * 功能模块卡片组件
 */
const ModuleCard: React.FC<{
  title: string;
  icon: React.ReactNode;
  desc: string;
  status: 'completed' | 'developing' | 'planned';
}> = ({ title, icon, desc, status }) => {
  const { useToken } = theme;
  const { token } = useToken();

  const statusColors = {
    completed: '#52c41a',
    developing: '#1890ff', 
    planned: '#faad14'
  };

  const statusTexts = {
    completed: '已完成',
    developing: '开发中',
    planned: '规划中'
  };

  return (
    <Card
      hoverable
      style={{
        height: '100%',
        borderColor: statusColors[status],
      }}
      styles={{
        body: {
          padding: '20px',
        },
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: '32px', color: statusColors[status], marginBottom: 8 }}>
          {icon}
        </div>
        <h3 style={{ color: token.colorTextHeading, marginBottom: 4 }}>
          {title}
        </h3>
        <div style={{ 
          color: statusColors[status], 
          fontSize: '12px',
          fontWeight: 'bold'
        }}>
          {statusTexts[status]}
        </div>
      </div>
      <p style={{
        color: token.colorTextSecondary,
        lineHeight: '22px',
        textAlign: 'center',
        margin: 0
      }}>
        {desc}
      </p>
    </Card>
  );
};

const Welcome: React.FC = () => {
  const { token } = theme.useToken();
  const { initialState } = useModel('@@initialState');
  
  return (
    <PageContainer>
      {/* 主要介绍卡片 */}
      <Card
        style={{
          borderRadius: 8,
          marginBottom: 24,
        }}
        styles={{
          body: {
            backgroundImage:
              initialState?.settings?.navTheme === 'realDark'
                ? 'background-image: linear-gradient(75deg, #1A1B1F 0%, #191C1F 100%)'
                : 'background-image: linear-gradient(75deg, #E6F7FF 0%, #F0F9FF 100%)',
          },
        }}
      >
        <div style={{
          backgroundPosition: '100% -30%',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '274px auto',
          backgroundImage: "url('https://gw.alipayobjects.com/mdn/rms_a9745b/afts/img/A*BuFmQqsB2iAAAAAAAAAAAAAAARQnAQ')",
        }}>
          <div style={{
            fontSize: '24px',
            color: token.colorTextHeading,
            fontWeight: 'bold',
            marginBottom: 8,
          }}>
            数疗平台
          </div>
          <div style={{
            fontSize: '16px',
            color: '#1890ff',
            marginBottom: 16,
          }}>
            Intelligent Chronic Disease Rehabilitation Management Platform
          </div>
          <p style={{
            fontSize: '14px',
            color: token.colorTextSecondary,
            lineHeight: '22px',
            marginTop: 16,
            marginBottom: 32,
            width: '65%',
          }}>
            为医疗机构提供一个B端解决方案，通过整合患者院内外的健康数据，利用AI算法进行风险识别与预警，
            并赋能医护人员为患者提供标准化的、个性化的康复指导与教育，最终实现提升患者康复效果、降低再入院率、提高医疗服务效率的目标。
          </p>
        </div>
      </Card>

      {/* 统计数据 */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="合作医疗机构"
              value={4}
              prefix={<BankOutlined />}
              valueStyle={{ color: '#1890ff' }}
              suffix="家"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="在管患者总数"
              value={2622}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#52c41a' }}
              suffix="人"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="医护人员"
              value={143}
              prefix={<HeartOutlined />}
              valueStyle={{ color: '#fa8c16' }}
              suffix="人"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="本月新增患者"
              value={239}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#722ed1' }}
              suffix="人"
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        {/* 功能模块 */}
        <Col xs={24} lg={16}>
          <Card title="核心功能模块" style={{ height: '100%' }}>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12} md={8}>
                <ModuleCard
                  title="医疗机构管理"
                  icon={<BankOutlined />}
                  desc="支持多院区/科室的医疗集团用户，进行合作机构的筛选和切换管理"
                  status="completed"
                />
              </Col>
              <Col xs={24} sm={12} md={8}>
                <ModuleCard
                  title="患者管理"
                  icon={<TeamOutlined />}
                  desc="患者列表管理、分组管理、医患沟通IM系统，提供便捷的患者管理功能"
                  status="planned"
                />
              </Col>
              <Col xs={24} sm={12} md={8}>
                <ModuleCard
                  title="健康监测"
                  icon={<MonitorOutlined />}
                  desc="实时健康数据监测、异常告警、数据可视化分析和周期性报告生成"
                  status="planned"
                />
              </Col>
              <Col xs={24} sm={12} md={8}>
                <ModuleCard
                  title="患者教育"
                  icon={<BookOutlined />}
                  desc="自动化教育路径、定时触达、内容自定义，提供个性化患者教育服务"
                  status="planned"
                />
              </Col>
              <Col xs={24} sm={12} md={8}>
                <ModuleCard
                  title="工作台"
                  icon={<HeartOutlined />}
                  desc="任务总览、今日待办、管理成效展示，为医护人员提供高效的工作界面"
                  status="developing"
                />
              </Col>
            </Row>
          </Card>
        </Col>

        {/* 开发进度 */}
        <Col xs={24} lg={8}>
          <Card title="开发进度" style={{ height: '100%' }}>
            <Timeline
              items={[
                {
                  color: 'green',
                  children: (
                    <div>
                      <div style={{ fontWeight: 'bold' }}>医疗机构管理模块</div>
                      <div style={{ color: token.colorTextSecondary, fontSize: '12px' }}>
                        已完成 - 支持机构切换、统计展示、详情查看
                      </div>
                    </div>
                  ),
                },
                {
                  color: 'blue',
                  children: (
                    <div>
                      <div style={{ fontWeight: 'bold' }}>工作台模块</div>
                      <div style={{ color: token.colorTextSecondary, fontSize: '12px' }}>
                        开发中 - 任务总览、数据分析、实时监控
                      </div>
                    </div>
                  ),
                },
                {
                  color: 'gray',
                  children: (
                    <div>
                      <div style={{ fontWeight: 'bold' }}>患者管理模块</div>
                      <div style={{ color: token.colorTextSecondary, fontSize: '12px' }}>
                        规划中 - 患者列表、医患沟通、智能方案
                      </div>
                    </div>
                  ),
                },
                {
                  color: 'gray',
                  children: (
                    <div>
                      <div style={{ fontWeight: 'bold' }}>健康监测模块</div>
                      <div style={{ color: token.colorTextSecondary, fontSize: '12px' }}>
                        规划中 - 数据监测、异常告警、可视化分析
                      </div>
                    </div>
                  ),
                },
                {
                  color: 'gray',
                  children: (
                    <div>
                      <div style={{ fontWeight: 'bold' }}>患者教育模块</div>
                      <div style={{ color: token.colorTextSecondary, fontSize: '12px' }}>
                        规划中 - 教育路径、定时触达、内容管理
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          </Card>
        </Col>
      </Row>
    </PageContainer>
  );
};

export default Welcome;