import React from 'react';
import { Card, Col, Row, Statistic } from 'antd';
import { UserOutlined, TeamOutlined, PlusOutlined, BedOutlined } from '@ant-design/icons';
import type { InstitutionStats } from '../data.d';

interface InstitutionStatsProps {
  stats: InstitutionStats;
  loading?: boolean;
}

const InstitutionStatsCard: React.FC<InstitutionStatsProps> = ({ stats, loading = false }) => {
  return (
    <div data-testid="institution-stats">
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Card loading={loading}>
            <Statistic
              title="在管患者数"
              value={stats.patientCount}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card loading={loading}>
            <Statistic
              title="医护人员数"
              value={stats.staffCount}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card loading={loading}>
            <Statistic
              title="本月新增患者"
              value={stats.monthlyNewPatients}
              prefix={<PlusOutlined />}
              valueStyle={{ color: '#fa8c16' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card loading={loading}>
            <Statistic
              title="床位使用率"
              value={stats.occupancyRate}
              suffix="%"
              prefix={<BedOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default InstitutionStatsCard;
