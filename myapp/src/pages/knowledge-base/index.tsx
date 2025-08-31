import { PageContainer } from '@ant-design/pro-components';
import { Result, Button, Card, Row, Col, Statistic, Space } from 'antd';
import { 
  BookOutlined, 
  FileTextOutlined, 
  PlayCircleOutlined, 
  FormOutlined,
  SnippetsOutlined,
  RocketOutlined
} from '@ant-design/icons';
import React from 'react';

const KnowledgeBase: React.FC = () => {
  return (
    <PageContainer
      title="知识库"
      subTitle="数疗平台 - 知识库管理"
    >
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* 功能预览卡片 */}
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="知识文章"
                value={0}
                prefix={<FileTextOutlined />}
                valueStyle={{ color: '#1890ff' }}
                suffix="篇"
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="教学视频"
                value={0}
                prefix={<PlayCircleOutlined />}
                valueStyle={{ color: '#52c41a' }}
                suffix="个"
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="问卷模板"
                value={0}
                prefix={<FormOutlined />}
                valueStyle={{ color: '#fa8c16' }}
                suffix="套"
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="方案模板"
                value={0}
                prefix={<SnippetsOutlined />}
                valueStyle={{ color: '#722ed1' }}
                suffix="个"
              />
            </Card>
          </Col>
        </Row>

        {/* 暂未开发提示 */}
        <Card>
          <Result
            icon={<BookOutlined style={{ color: '#1890ff' }} />}
            title="知识库功能开发中"
            subTitle="知识库模块正在开发中，将包含以下功能："
            extra={
              <Space direction="vertical" size="middle">
                <div style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto' }}>
                  <ul style={{ fontSize: '14px', lineHeight: '2' }}>
                    <li><strong>知识文章管理</strong> - 康复指导文章、健康科普内容的创建、编辑和发布</li>
                    <li><strong>教学视频库</strong> - 康复训练视频、健康教育视频的上传和管理</li>
                    <li><strong>问卷模板库</strong> - 患者评估问卷、依从性调查问卷的模板管理</li>
                    <li><strong>方案模板库</strong> - 个性化康复方案模板的创建和复用</li>
                    <li><strong>内容推送</strong> - 根据患者情况智能推送相关教育内容</li>
                    <li><strong>学习跟踪</strong> - 患者学习进度和效果的数据分析</li>
                  </ul>
                </div>
                <Space>
                  <Button type="primary" icon={<RocketOutlined />}>
                    查看开发进度
                  </Button>
                  <Button>
                    返回工作台
                  </Button>
                </Space>
              </Space>
            }
          />
        </Card>

        {/* 功能预览 */}
        <Card title="功能预览">
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <Card size="small" title="知识文章" style={{ height: '200px' }}>
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'center', 
                  alignItems: 'center',
                  height: '120px',
                  color: '#999'
                }}>
                  <FileTextOutlined style={{ fontSize: '32px', marginBottom: '8px' }} />
                  <div>康复指导文章</div>
                  <div>健康科普内容</div>
                </div>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card size="small" title="教学视频" style={{ height: '200px' }}>
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'center', 
                  alignItems: 'center',
                  height: '120px',
                  color: '#999'
                }}>
                  <PlayCircleOutlined style={{ fontSize: '32px', marginBottom: '8px' }} />
                  <div>康复训练视频</div>
                  <div>健康教育视频</div>
                </div>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card size="small" title="问卷模板" style={{ height: '200px' }}>
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'center', 
                  alignItems: 'center',
                  height: '120px',
                  color: '#999'
                }}>
                  <FormOutlined style={{ fontSize: '32px', marginBottom: '8px' }} />
                  <div>患者评估问卷</div>
                  <div>依从性调查问卷</div>
                </div>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card size="small" title="方案模板" style={{ height: '200px' }}>
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'center', 
                  alignItems: 'center',
                  height: '120px',
                  color: '#999'
                }}>
                  <SnippetsOutlined style={{ fontSize: '32px', marginBottom: '8px' }} />
                  <div>个性化康复方案</div>
                  <div>治疗方案模板</div>
                </div>
              </Card>
            </Col>
          </Row>
        </Card>
      </Space>
    </PageContainer>
  );
};

export default KnowledgeBase;
