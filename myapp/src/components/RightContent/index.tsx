import { Select } from 'antd';
import { BankOutlined } from '@ant-design/icons';
import React from 'react';

const { Option } = Select;

export const InstitutionSelector: React.FC = () => {
  return (
    <Select
      defaultValue="hospital1"
      style={{ width: 200 }}
      placeholder="选择医疗机构"
      prefix={<BankOutlined />}
    >
      <Option value="hospital1">北京协和医院</Option>
      <Option value="hospital2">北京大学第一医院</Option>
      <Option value="hospital3">清华大学附属北京清华长庚医院</Option>
      <Option value="hospital4">首都医科大学附属北京天坛医院</Option>
    </Select>
  );
};

export const RightContent: React.FC = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
      <InstitutionSelector />
    </div>
  );
};
