import React from 'react';
import { Card, Row, Col, Statistic, Tag, Timeline } from 'antd';

interface AbnormalRecord {
  id: string;
  type: string;
  description: string;
  level: string;
  time: string;
  status: string;
}

interface Patient {
  healthData: {
    bloodPressure: { systolic: number; diastolic: number; status: string };
    heartRate: { value: number; status: string };
  };
  abnormalRecords: AbnormalRecord[];
}

interface HealthTabProps {
  patient: Patient;
  getStatusColor: (status: string) => string;
  getStatusText: (status: string) => string;
}

const HealthTab: React.FC<HealthTabProps> = ({
  patient,
  getStatusColor,
  getStatusText
}) => {
  return (
    <Card>
      <Row gutter={[16, 16]}>
        {/* 收缩压监测 */}
        <Col xs={24}>
          <Card title="收缩压监测" size="small">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Statistic
                title="收缩压"
                value={patient.healthData.bloodPressure.systolic}
                suffix="mmHg"
                valueStyle={{
                  color: getStatusColor(patient.healthData.bloodPressure.status),
                  fontSize: '24px'
                }}
              />
              <Tag
                color={getStatusColor(patient.healthData.bloodPressure.status)}
                style={{ fontSize: '14px', padding: '4px 12px' }}
              >
                {getStatusText(patient.healthData.bloodPressure.status)}
              </Tag>
            </div>
          </Card>
        </Col>

        {/* 舒张压监测 */}
        <Col xs={24}>
          <Card title="舒张压监测" size="small">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Statistic
                title="舒张压"
                value={patient.healthData.bloodPressure.diastolic}
                suffix="mmHg"
                valueStyle={{
                  color: getStatusColor(patient.healthData.bloodPressure.status),
                  fontSize: '24px'
                }}
              />
              <Tag
                color={getStatusColor(patient.healthData.bloodPressure.status)}
                style={{ fontSize: '14px', padding: '4px 12px' }}
              >
                {getStatusText(patient.healthData.bloodPressure.status)}
              </Tag>
            </div>
          </Card>
        </Col>

        {/* 心率监测 */}
        <Col xs={24}>
          <Card title="心率监测" size="small">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Statistic
                title="静息心率"
                value={patient.healthData.heartRate.value}
                suffix="次/分"
                valueStyle={{
                  color: getStatusColor(patient.healthData.heartRate.status),
                  fontSize: '24px'
                }}
              />
              <Tag
                color={getStatusColor(patient.healthData.heartRate.status)}
                style={{ fontSize: '14px', padding: '4px 12px' }}
              >
                {getStatusText(patient.healthData.heartRate.status)}
              </Tag>
            </div>
          </Card>
        </Col>

        {/* 异常记录 */}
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
  );
};

export default HealthTab;
