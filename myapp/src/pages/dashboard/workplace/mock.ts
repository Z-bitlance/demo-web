// AI任务运行模拟数据
export const aiTaskData = {
  // AI任务发送情况
  taskSending: {
    total: 156,
    completed: 142,
    pending: 14,
    completionRate: 91.0
  },
  
  // AI异常识别情况
  abnormalDetection: {
    total: 128,
    level1Abnormal: 8,
    level2Abnormal: 15,
    normal: 105
  },
  
  // AI依从性预警情况
  complianceWarning: {
    total: 128,
    highRisk: 3,
    mediumRisk: 9,
    lowRisk: 116
  }
};

// 今日待办模拟数据
export const todayTodoData = [
  {
    id: '1',
    patientId: 'P001',
    patientName: '王高南',
    group: '心内科A组',
    abnormalType: '一级异常',
    description: '连续三夜睡眠心率异常',
    priority: 'high',
    time: '2小时前',
  },
  {
    id: '2',
    patientId: 'P002', 
    patientName: '李明华',
    group: '心内科B组',
    abnormalType: '用药依从性',
    description: '阿司匹林服用依从性下降',
    priority: 'medium',
    time: '4小时前',
  },
  {
    id: '3',
    patientId: 'P003',
    patientName: '张晓红',
    group: '心外科A组',
    abnormalType: '复诊提醒',
    description: '术后3个月复诊时间到期',
    priority: 'low',
    time: '1天前',
  },
  {
    id: '4',
    patientId: 'P004',
    patientName: '刘建国',
    group: '心内科A组',
    abnormalType: '二级异常',
    description: '血压监测数据异常波动',
    priority: 'medium',
    time: '6小时前',
  },
  {
    id: '5',
    patientId: 'P005',
    patientName: '陈美丽',
    group: '康复科',
    abnormalType: '运动依从性',
    description: '康复训练完成度不足50%',
    priority: 'low',
    time: '8小时前',
  }
];

// 管理成效 - 平均空腹血糖趋势数据
export const bloodSugarTrendData = [
  { date: '2024-01-01', value: 7.2 },
  { date: '2024-01-02', value: 7.0 },
  { date: '2024-01-03', value: 6.8 },
  { date: '2024-01-04', value: 6.9 },
  { date: '2024-01-05', value: 6.7 },
  { date: '2024-01-06', value: 6.5 },
  { date: '2024-01-07', value: 6.6 },
  { date: '2024-01-08', value: 6.4 },
  { date: '2024-01-09', value: 6.3 },
  { date: '2024-01-10', value: 6.2 },
  { date: '2024-01-11', value: 6.1 },
  { date: '2024-01-12', value: 6.0 },
  { date: '2024-01-13', value: 5.9 },
  { date: '2024-01-14', value: 5.8 }
];

// 机构筛选栏数据
export const institutionFilterData = {
  currentInstitution: '国家医学中心 | 阜外西山院区',
  project: '心血管疾病管理项目',
  timeRange: '近30天',
  totalPatients: 128,
  totalProjects: 3,
  researchGroups: 8
};

// 系统通知数据
export const systemNotifications = [
  {
    id: '1',
    title: '系统升级完成',
    content: 'AI预警系统已升级至v2.1版本，新增心率异常检测功能',
    type: 'info',
    time: '2小时前',
    read: false,
  },
  {
    id: '2',
    title: '新增AI预警算法',
    content: '血糖异常预警算法已上线，可提前24小时预测血糖波动风险',
    type: 'success',
    time: '1天前',
    read: false,
  },
  {
    id: '3',
    title: '数据备份完成',
    content: '系统已完成本周数据备份，所有患者数据安全无误',
    type: 'success',
    time: '3天前',
    read: true,
  },
  {
    id: '4',
    title: '维护通知',
    content: '系统将于本周日凌晨2:00-4:00进行例行维护，期间可能影响部分功能使用',
    type: 'warning',
    time: '5天前',
    read: true,
  },
];
