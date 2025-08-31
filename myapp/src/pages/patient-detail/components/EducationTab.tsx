import React from 'react';
import { Card, Alert } from 'antd';

const EducationTab: React.FC = () => {
  return (
    <Card>
      <Alert
        message="患者教育功能开发中"
        description="将包含教育内容推送、学习进度跟踪、知识库管理等功能"
        type="info"
        showIcon
      />
    </Card>
  );
};

export default EducationTab;
