import React from 'react';
import { Card, Descriptions, Tag, Tabs } from 'antd';
import type { MedicalInstitution } from '../data.d';

const { TabPane } = Tabs;

interface InstitutionDetailsProps {
  institution: MedicalInstitution;
  loading?: boolean;
}

const InstitutionDetails: React.FC<InstitutionDetailsProps> = ({ 
  institution, 
  loading = false 
}) => {
  return (
    <div data-testid="institution-details">
      <Card loading={loading}>
        <Tabs defaultActiveKey="info">
          <TabPane tab="机构信息" key="info">
            <Descriptions column={2} bordered>
              <Descriptions.Item label="机构名称">
                {institution.name}
              </Descriptions.Item>
              <Descriptions.Item label="科室">
                {institution.department}
              </Descriptions.Item>
              <Descriptions.Item label="地址" span={2}>
                {institution.address}
              </Descriptions.Item>
              <Descriptions.Item label="联系电话">
                {institution.phone}
              </Descriptions.Item>
              <Descriptions.Item label="状态">
                <Tag color={institution.status === 'active' ? 'green' : 'red'}>
                  {institution.status === 'active' ? '正常运营' : '暂停服务'}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="创建时间">
                {new Date(institution.createTime).toLocaleDateString()}
              </Descriptions.Item>
              <Descriptions.Item label="更新时间">
                {new Date(institution.updateTime).toLocaleDateString()}
              </Descriptions.Item>
            </Descriptions>
          </TabPane>
          <TabPane tab="科室设置" key="departments">
            <Descriptions column={1} bordered>
              <Descriptions.Item label="主要科室">
                <Tag color="blue">{institution.department}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="协作科室">
                <Tag color="cyan">急诊科</Tag>
                <Tag color="cyan">ICU</Tag>
                <Tag color="cyan">影像科</Tag>
                <Tag color="cyan">检验科</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="床位配置">
                普通病房: 45床，重症监护: 8床，急诊观察: 12床
              </Descriptions.Item>
            </Descriptions>
          </TabPane>
        </Tabs>
      </Card>
    </div>
  );
};

export default InstitutionDetails;
