import React, { useMemo } from 'react';
import { PageContainer } from '@ant-design/pro-components';
import { Card, Space, Result, Button } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import InstitutionSelector from './components/InstitutionSelector';
import InstitutionStats from './components/InstitutionStats';
import InstitutionDetails from './components/InstitutionDetails';
import { useInstitutions } from './hooks/useInstitutions';
import { useStyles } from './style';
import type { MedicalInstitution, InstitutionStats as StatsType } from './data.d';

const MedicalInstitution: React.FC = () => {
  const { styles } = useStyles();
  const {
    institutions,
    selectedInstitution,
    loading,
    error,
    selectInstitution,
    refreshInstitutions,
  } = useInstitutions();

  // 模拟统计数据 - 使用 useMemo 优化性能
  const institutionStats = useMemo((): StatsType | null => {
    if (!selectedInstitution) return null;
    
    return {
      patientCount: selectedInstitution.patientCount,
      staffCount: selectedInstitution.staffCount,
      monthlyNewPatients: selectedInstitution.monthlyNewPatients,
      totalBeds: Math.floor(selectedInstitution.patientCount * 0.8), // 模拟床位数
      occupancyRate: Math.floor(Math.random() * 30 + 70), // 模拟使用率70-100%
    };
  }, [selectedInstitution]);

  // 错误状态渲染
  if (error && !loading) {
    return (
      <PageContainer title="医疗机构管理">
        <Result
          status="error"
          title="加载失败"
          subTitle={error}
          extra={
            <Button 
              type="primary" 
              icon={<ReloadOutlined />} 
              onClick={refreshInstitutions}
            >
              重新加载
            </Button>
          }
        />
      </PageContainer>
    );
  }

  return (
    <div className={styles.container}>
      <PageContainer
        title="医疗机构管理"
        extra={
          <div className={styles.headerExtra}>
            <InstitutionSelector
              institutions={institutions}
              selectedInstitution={selectedInstitution!}
              onSelect={selectInstitution}
              loading={loading}
            />
            <Button 
              icon={<ReloadOutlined />} 
              onClick={refreshInstitutions}
              loading={loading}
            >
              刷新
            </Button>
          </div>
        }
      >
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          {/* 统计卡片 */}
          {selectedInstitution && institutionStats && (
            <div className={styles.statsCard}>
              <InstitutionStats
                stats={institutionStats}
                loading={loading}
              />
            </div>
          )}

          {/* 机构详情 */}
          {selectedInstitution && (
            <div className={styles.detailsCard}>
              <InstitutionDetails
                institution={selectedInstitution}
                loading={loading}
              />
            </div>
          )}

          {/* 快速操作卡片 */}
          <Card title="快速操作" loading={loading}>
            <div className={styles.quickActions}>
              <Space wrap>
                <span>• 患者管理系统</span>
                <span>• 医护人员管理</span>
                <span>• 设备管理</span>
                <span>• 数据报表</span>
                <span>• 系统设置</span>
                <span>• 权限管理</span>
              </Space>
            </div>
          </Card>
        </Space>
      </PageContainer>
    </div>
  );
};

export default MedicalInstitution;
