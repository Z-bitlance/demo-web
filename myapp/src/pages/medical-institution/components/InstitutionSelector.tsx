import React from 'react';
import { Select, Space, Avatar } from 'antd';
import { BankOutlined } from '@ant-design/icons';
import type { InstitutionSelectorProps } from '../data.d';

const { Option } = Select;

const InstitutionSelector: React.FC<InstitutionSelectorProps> = ({
  institutions,
  selectedInstitution,
  onSelect,
  loading = false,
}) => {
  const handleChange = (value: string) => {
    const institution = institutions.find(item => item.id === value);
    if (institution) {
      onSelect(institution);
    }
  };

  return (
    <Select
      data-testid="institution-selector"
      style={{ minWidth: 280 }}
      value={selectedInstitution?.id}
      onChange={handleChange}
      loading={loading}
      placeholder="请选择医疗机构"
      optionLabelProp="label"
    >
      {institutions.map(institution => (
        <Option
          key={institution.id}
          value={institution.id}
          label={
            <Space>
              <Avatar size="small" icon={<BankOutlined />} />
              <span>{institution.name}{institution.department}</span>
            </Space>
          }
        >
          <Space>
            <Avatar size="small" icon={<BankOutlined />} />
            <div>
              <div style={{ fontWeight: 500 }}>
                {institution.name}{institution.department}
              </div>
              <div style={{ fontSize: '12px', color: '#666' }}>
                {institution.address}
              </div>
            </div>
          </Space>
        </Option>
      ))}
    </Select>
  );
};

export default InstitutionSelector;
