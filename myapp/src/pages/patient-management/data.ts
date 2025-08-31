// 患者消息列表模拟数据
export interface PatientMessage {
  id: string;
  patientId: string;
  patientName: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  status: 'online' | 'offline';
  department: string;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'doctor' | 'ai' | 'system';
  content: string;
  timestamp: string;
  sender?: string;
  messageType?: 'text' | 'image' | 'file' | 'questionnaire' | 'report';
}

export interface PatientDetail {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  department: string;
  doctor: string;
  riskLevel: 'high' | 'medium' | 'low';
  diagnosis: string;
  admissionDate: string;
  lastVisit: string;
  nextVisit: string;
}

// 为每个患者创建医疗数据
export const patientMedicalData: Record<string, any> = {
  'P001': {
    id: 'P001',
    name: '王高南',
    age: 58,
    gender: '男',
    phone: '138****1234',
    department: '心内科',
    status: 'active',
    riskLevel: 'high',
    diagnosis: '冠心病 PCI术后',
    admissionDate: '2024-09-15',
    dischargeDate: '2024-09-20',
    lastVisit: '2024-12-15',
    nextVisit: '2024-12-25',
    abnormalCount: 3,
    complianceRate: 85,
    healthData: {
      bloodPressure: { systolic: 145, diastolic: 95, status: 'high' },
      heartRate: { value: 92, status: 'normal' },
      bloodSugar: { value: 6.8, status: 'high' },
      weight: { value: 75.2, status: 'normal' },
      sleepHours: { value: 6.5, status: 'low' },
    },
    abnormalRecords: [
      {
        id: '1',
        type: '血压异常',
        description: '连续3天血压高于140/90mmHg',
        level: 'high',
        time: '2024-12-18 08:30',
        status: 'unhandled',
      },
      {
        id: '2',
        type: '心率异常',
        description: '夜间心率持续偏高',
        level: 'medium',
        time: '2024-12-17 22:15',
        status: 'processing',
      },
      {
        id: '3',
        type: '用药依从性',
        description: '阿司匹林服用依从性下降',
        level: 'low',
        time: '2024-12-16 14:20',
        status: 'resolved',
      },
    ],
    managementPlan: {
      status: 'active',
      lastUpdated: '2024-12-10',
      items: [
        {
          id: '1',
          title: '血压管理',
          content: '每日监测血压，控制在140/90mmHg以下',
          status: 'ongoing',
        },
        {
          id: '2',
          title: '用药指导',
          content: '按时服用阿司匹林、他汀类药物',
          status: 'ongoing',
        },
        {
          id: '3',
          title: '运动康复',
          content: '每周进行3-4次有氧运动，每次30分钟',
          status: 'completed',
        },
      ],
    },
    aiReminder: {
      type: 'warning',
      message: '患者连续3天夜间平均心率分别为90, 92, 95次/分，高于预警阈值',
      description: '建议：1. 增加一次动态心电图监测；2. 调整晚间用药剂量；3. 推送睡眠管理教育文章',
      showIcon: true
    },
    medicalRecords: [
      {
        id: '1',
        type: '入院记录',
        date: '2024-09-15',
        content: '患者因胸痛入院，诊断为急性心肌梗死',
      },
      {
        id: '2',
        type: '手术记录',
        date: '2024-09-16',
        content: '行PCI手术，植入支架2枚',
      },
      {
        id: '3',
        type: '出院记录',
        date: '2024-09-20',
        content: '病情稳定，出院继续康复治疗',
      },
    ],
  },
  'P002': {
    id: 'P002',
    name: '李明华',
    age: 62,
    gender: '男',
    phone: '139****5678',
    department: '心内科',
    status: 'active',
    riskLevel: 'high',
    diagnosis: '高血压性心脏病',
    admissionDate: '2024-10-01',
    dischargeDate: '2024-10-05',
    lastVisit: '2024-12-16',
    nextVisit: '2024-12-30',
    abnormalCount: 2,
    complianceRate: 78,
    healthData: {
      bloodPressure: { systolic: 150, diastolic: 95, status: 'high' },
      heartRate: { value: 88, status: 'normal' },
      bloodSugar: { value: 5.2, status: 'normal' },
      weight: { value: 72.5, status: 'normal' },
      sleepHours: { value: 7.0, status: 'normal' },
    },
    abnormalRecords: [
      {
        id: '1',
        type: '胸闷症状',
        description: '胸闷持续约2小时，轻微活动后加重',
        level: 'high',
        time: '2024-12-16 13:30',
        status: 'processing',
      },
      {
        id: '2',
        type: '血压偏高',
        description: '血压150/95mmHg，超出正常范围',
        level: 'medium',
        time: '2024-12-16 13:35',
        status: 'unhandled',
      },
    ],
    managementPlan: {
      status: 'active',
      lastUpdated: '2024-12-15',
      items: [
        {
          id: '1',
          title: '降压治疗',
          content: '使用ACEI类药物控制血压',
          status: 'ongoing',
        },
        {
          id: '2',
          title: '症状监测',
          content: '每日记录胸闷等不适症状',
          status: 'ongoing',
        },
      ],
    },
    aiReminder: {
      type: 'warning',
      message: '患者血压150/95mmHg，胸闷症状持续2小时',
      description: '建议：1. 立即服用短效降压药；2. 安排心电图检查；3. 增加心脏超声评估',
      showIcon: true
    },
    medicalRecords: [
      {
        id: '1',
        type: '初诊记录',
        date: '2024-10-01',
        content: '患者因胸闷、气短就诊，诊断为高血压性心脏病',
      },
      {
        id: '2',
        type: '治疗记录',
        date: '2024-10-02',
        content: '开始ACEI药物治疗，血压逐渐控制',
      },
    ],
  },
  'P003': {
    id: 'P003',
    name: '张小妹',
    age: 45,
    gender: '女',
    phone: '137****9012',
    department: '普外科',
    status: 'active',
    riskLevel: 'medium',
    diagnosis: '胆囊结石术后',
    admissionDate: '2024-11-15',
    dischargeDate: '2024-11-20',
    lastVisit: '2024-12-15',
    nextVisit: '2024-12-29',
    abnormalCount: 1,
    complianceRate: 92,
    healthData: {
      bloodPressure: { systolic: 120, diastolic: 80, status: 'normal' },
      heartRate: { value: 75, status: 'normal' },
      bloodSugar: { value: 4.8, status: 'normal' },
      weight: { value: 58.0, status: 'normal' },
      sleepHours: { value: 8.0, status: 'normal' },
    },
    abnormalRecords: [
      {
        id: '1',
        type: '术后恢复',
        description: '胆囊切除术后恢复良好',
        level: 'low',
        time: '2024-12-15 12:00',
        status: 'resolved',
      },
    ],
    managementPlan: {
      status: 'active',
      lastUpdated: '2024-12-14',
      items: [
        {
          id: '1',
          title: '饮食调整',
          content: '低脂饮食，避免油腻食物',
          status: 'ongoing',
        },
        {
          id: '2',
          title: '伤口护理',
          content: '保持伤口清洁干燥，按时换药',
          status: 'completed',
        },
      ],
    },
    aiReminder: {
      type: 'info',
      message: '患者胆囊切除术后恢复良好，无明显并发症',
      description: '建议：1. 继续低脂饮食；2. 定期复查肝胆超声；3. 遵医嘱调整饮食习惯',
      showIcon: true
    },
    medicalRecords: [
      {
        id: '1',
        type: '手术记录',
        date: '2024-11-16',
        content: '行腹腔镜胆囊切除术，手术顺利',
      },
      {
        id: '2',
        type: '术后随访',
        date: '2024-11-18',
        content: '伤口愈合良好，无明显并发症',
      },
    ],
  },
  'P004': {
    id: 'P004',
    name: '王建国',
    age: 55,
    gender: '男',
    phone: '136****3456',
    department: '内科',
    status: 'active',
    riskLevel: 'medium',
    diagnosis: '糖尿病前期',
    admissionDate: '2024-08-01',
    dischargeDate: '2024-08-03',
    lastVisit: '2024-12-15',
    nextVisit: '2024-12-28',
    abnormalCount: 0,
    complianceRate: 88,
    healthData: {
      bloodPressure: { systolic: 135, diastolic: 85, status: 'normal' },
      heartRate: { value: 78, status: 'normal' },
      bloodSugar: { value: 6.2, status: 'medium' },
      weight: { value: 68.5, status: 'normal' },
      sleepHours: { value: 7.5, status: 'normal' },
    },
    abnormalRecords: [],
    managementPlan: {
      status: 'active',
      lastUpdated: '2024-12-10',
      items: [
        {
          id: '1',
          title: '血糖监测',
          content: '每周监测空腹血糖1-2次',
          status: 'ongoing',
        },
        {
          id: '2',
          title: '饮食控制',
          content: '控制碳水化合物摄入，增加蔬菜摄入',
          status: 'ongoing',
        },
      ],
    },
    aiReminder: {
      type: 'info',
      message: '患者空腹血糖6.2mmol/L，处于糖尿病前期',
      description: '建议：1. 加强血糖监测频率；2. 调整饮食结构；3. 增加适量运动；4. 定期复查',
      showIcon: true
    },
    medicalRecords: [
      {
        id: '1',
        type: '初诊记录',
        date: '2024-08-01',
        content: '空腹血糖6.2mmol/L，诊断为糖尿病前期',
      },
      {
        id: '2',
        type: '复查记录',
        date: '2024-12-15',
        content: '血糖控制稳定，各项指标基本正常',
      },
    ],
  },
  'P005': {
    id: 'P005',
    name: '陈美丽',
    age: 52,
    gender: '女',
    phone: '135****7890',
    department: '康复科',
    status: 'active',
    riskLevel: 'low',
    diagnosis: '膝关节置换术后',
    admissionDate: '2024-06-01',
    dischargeDate: '2024-06-15',
    lastVisit: '2024-12-15',
    nextVisit: '2024-12-27',
    abnormalCount: 0,
    complianceRate: 95,
    healthData: {
      bloodPressure: { systolic: 125, diastolic: 82, status: 'normal' },
      heartRate: { value: 72, status: 'normal' },
      bloodSugar: { value: 5.0, status: 'normal' },
      weight: { value: 62.0, status: 'normal' },
      sleepHours: { value: 7.8, status: 'normal' },
    },
    abnormalRecords: [],
    managementPlan: {
      status: 'active',
      lastUpdated: '2024-12-14',
      items: [
        {
          id: '1',
          title: '康复训练',
          content: '每周进行3-4次关节功能训练',
          status: 'ongoing',
        },
        {
          id: '2',
          title: '疼痛管理',
          content: '必要时使用NSAIDs控制疼痛',
          status: 'ongoing',
        },
      ],
    },
    aiReminder: {
      type: 'success',
      message: '患者关节置换术后康复进展良好，功能恢复满意',
      description: '建议：1. 继续坚持康复训练；2. 定期复查关节功能；3. 适当增加日常活动量',
      showIcon: true
    },
    medicalRecords: [
      {
        id: '1',
        type: '手术记录',
        date: '2024-06-05',
        content: '行左侧膝关节置换术，手术顺利',
      },
      {
        id: '2',
        type: '康复评估',
        date: '2024-12-15',
        content: '关节功能恢复良好，步态正常',
      },
    ],
  },
  'P006': {
    id: 'P006',
    name: '刘志强',
    age: 48,
    gender: '男',
    phone: '134****2345',
    department: '内分泌科',
    status: 'active',
    riskLevel: 'medium',
    diagnosis: '2型糖尿病',
    admissionDate: '2024-09-01',
    dischargeDate: '2024-09-05',
    lastVisit: '2024-12-15',
    nextVisit: '2024-12-26',
    abnormalCount: 1,
    complianceRate: 82,
    healthData: {
      bloodPressure: { systolic: 130, diastolic: 85, status: 'normal' },
      heartRate: { value: 76, status: 'normal' },
      bloodSugar: { value: 8.5, status: 'high' },
      weight: { value: 78.0, status: 'high' },
      sleepHours: { value: 6.8, status: 'low' },
    },
    abnormalRecords: [
      {
        id: '1',
        type: '血糖偏高',
        description: '餐后血糖8.5mmol/L，超出目标范围',
        level: 'medium',
        time: '2024-12-16 09:30',
        status: 'processing',
      },
    ],
    managementPlan: {
      status: 'active',
      lastUpdated: '2024-12-15',
      items: [
        {
          id: '1',
          title: '降糖治疗',
          content: '口服降糖药联合胰岛素治疗',
          status: 'ongoing',
        },
        {
          id: '2',
          title: '饮食控制',
          content: '严格控制碳水化合物摄入',
          status: 'ongoing',
        },
        {
          id: '3',
          title: '体重管理',
          content: '通过饮食和运动控制体重',
          status: 'ongoing',
        },
      ],
    },
    aiReminder: {
      type: 'warning',
      message: '患者餐后血糖8.5mmol/L，血糖控制不佳，体重偏高',
      description: '建议：1. 调整胰岛素剂量；2. 加强饮食控制；3. 增加运动量；4. 定期监测血糖',
      showIcon: true
    },
    medicalRecords: [
      {
        id: '1',
        type: '诊断记录',
        date: '2024-09-01',
        content: '确诊为2型糖尿病，血糖控制不佳',
      },
      {
        id: '2',
        type: '治疗调整',
        date: '2024-12-15',
        content: '调整胰岛素剂量，增加运动建议',
      },
    ],
  },
};

// 患者消息列表数据
export const patientMessages: PatientMessage[] = [
  {
    id: '1',
    patientId: 'P001',
    patientName: '王高南-诊后管理…',
    avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
    lastMessage: '好的，谢谢医生！我会坚持的',
    lastMessageTime: '46分钟前',
    unreadCount: 1,
    status: 'online',
    department: '心内科A组',
  },
  {
    id: '2',
    patientId: 'P002',
    patientName: '李明华',
    avatar: 'https://gw.alipayobjects.com/zos/antfincdn/efFD%24IOql2/weixintupian_20170331104822.jpg',
    lastMessage: '好的医生，我马上服药，谢谢您！',
    lastMessageTime: '1小时前',
    unreadCount: 1,
    status: 'online',
    department: '心内科B组',
  },
  {
    id: '3',
    patientId: 'P003',
    patientName: '张晓红',
    avatar: 'https://gw.alipayobjects.com/zos/antfincdn/efFD%24IOql2/weixintupian_20170331104822.jpg',
    lastMessage: '好的，我记住了，谢谢医生！',
    lastMessageTime: '2小时前',
    unreadCount: 1,
    status: 'offline',
    department: '心外科A组',
  },
  {
    id: '4',
    patientId: 'P004',
    patientName: '刘建国',
    avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
    lastMessage: '太好了，谢谢医生！我会继续监测的',
    lastMessageTime: '3小时前',
    unreadCount: 1,
    status: 'online',
    department: '心内科A组',
  },
  {
    id: '5',
    patientId: 'P005',
    patientName: '陈美丽',
    avatar: 'https://gw.alipayobjects.com/zos/antfincdn/efFD%24IOql2/weixintupian_20170331104822.jpg',
    lastMessage: '好的医生，我会坚持的！',
    lastMessageTime: '4小时前',
    unreadCount: 1,
    status: 'offline',
    department: '康复科',
  },
  {
    id: '6',
    patientId: 'P006',
    patientName: '陈美丽',
    avatar: 'https://gw.alipayobjects.com/zos/antfincdn/efFD%24IOql2/weixintupian_20170331104822.jpg',
    lastMessage: '昨天晚上吃了点甜食，药物是按时服用的',
    lastMessageTime: '5小时前',
    unreadCount: 2,
    status: 'online',
    department: '内分泌科',
  },
];

// 聊天记录数据（医生端视角 - 我们是医生，对方是患者）
export const chatMessages: Record<string, ChatMessage[]> = {
  'P001': [
    {
      id: '1',
      type: 'ai',
      content: '系统已向患者王高南推送个性化健康建议：\n\n📋 **饮食建议**\n• 控制钠盐摄入，每日不超过6g\n• 增加富含钾的食物：香蕉、橙子、菠菜\n• 避免高脂肪食物，选择瘦肉和鱼类\n\n💊 **用药提醒**\n• 按时服用降压药，不可自行停药\n• 如有不适及时联系医生\n\n🏃‍♂️ **运动建议**\n• 每日步行30分钟\n• 避免剧烈运动',
      timestamp: '2024-12-16 09:00',
      sender: 'AI健康助手',
    },
    {
      id: '2',
      type: 'user',
      content: '医生您好，今日血压测量结果已上传，请您查看一下',
      timestamp: '2024-12-16 14:30',
    },
    {
      id: '3',
      type: 'doctor',
      content: '血压数据已查看，控制得不错。请继续保持规律作息和按时服药。',
      timestamp: '2024-12-16 14:35',
      sender: '我',
    },
    {
      id: '4',
      type: 'user',
      content: '好的，谢谢医生！我会坚持的',
      timestamp: '2024-12-16 14:40',
    },
    {
      id: '5',
      type: 'ai',
      content: '📊 **AI月报已生成**\n\n患者王高南本月健康数据分析：\n• 血压控制良好，平均值在正常范围内\n• 用药依从性：95%\n• 运动完成度：80%\n• 建议：继续保持当前治疗方案',
      timestamp: '2024-12-16 15:00',
      sender: 'AI分析师',
    },
  ],
  'P002': [
    {
      id: '1',
      type: 'user',
      content: '医生，我今天感觉胸闷，需要调整用药吗？',
      timestamp: '2024-12-16 13:30',
    },
    {
      id: '2',
      type: 'doctor',
      content: '您好，胸闷的症状需要重视。请先测量一下血压和心率，然后详细描述一下症状的持续时间和严重程度。',
      timestamp: '2024-12-16 13:35',
      sender: '我',
    },
    {
      id: '3',
      type: 'user',
      content: '血压150/95，心率88，胸闷持续约2小时，轻微活动后加重',
      timestamp: '2024-12-16 13:40',
    },
    {
      id: '4',
      type: 'doctor',
      content: '血压偏高，建议立即服用短效降压药，并注意休息。如症状持续或加重，请及时到医院就诊。',
      timestamp: '2024-12-16 13:42',
      sender: '我',
    },
    {
      id: '5',
      type: 'user',
      content: '好的医生，我马上服药，谢谢您！',
      timestamp: '2024-12-16 13:45',
    },
  ],
  'P003': [
    {
      id: '1',
      type: 'doctor',
      content: '您的术后恢复情况很好，请继续按时服药，注意休息。',
      timestamp: '2024-12-16 12:00',
      sender: '我',
    },
    {
      id: '2',
      type: 'user',
      content: '谢谢医生的建议，我会按时服药的',
      timestamp: '2024-12-16 12:30',
    },
    {
      id: '3',
      type: 'doctor',
      content: '很好，下次复诊记得带上最近的检查报告。有任何不适随时联系我。',
      timestamp: '2024-12-16 12:32',
      sender: '我',
    },
    {
      id: '4',
      type: 'user',
      content: '好的，我记住了，谢谢医生！',
      timestamp: '2024-12-16 12:35',
    },
  ],
  'P004': [
    {
      id: '1',
      type: 'user',
      content: '医生您好，复查报告已经出来了，麻烦您看一下',
      timestamp: '2024-12-16 11:00',
    },
    {
      id: '2',
      type: 'doctor',
      content: '报告已查看，各项指标基本正常，继续目前的治疗方案。注意定期监测血压。',
      timestamp: '2024-12-16 11:15',
      sender: '我',
    },
    {
      id: '3',
      type: 'user',
      content: '太好了，谢谢医生！我会继续监测的',
      timestamp: '2024-12-16 11:20',
    },
  ],
  'P005': [
    {
      id: '1',
      type: 'user',
      content: '医生，运动康复训练已完成，感觉不错',
      timestamp: '2024-12-16 10:00',
    },
    {
      id: '2',
      type: 'doctor',
      content: '很好！坚持康复训练对您的恢复很重要。请继续保持，下周我们调整训练强度。',
      timestamp: '2024-12-16 10:05',
      sender: '我',
    },
    {
      id: '3',
      type: 'user',
      content: '好的医生，我会坚持的！',
      timestamp: '2024-12-16 10:10',
    },
  ],
  'P006': [
    {
      id: '1',
      type: 'user',
      content: '医生您好，今天的血糖有点高，是什么原因呢？',
      timestamp: '2024-12-16 09:30',
    },
    {
      id: '2',
      type: 'doctor',
      content: '血糖升高可能与饮食、运动或药物有关。请回忆一下昨天的饮食情况，是否按时服药？',
      timestamp: '2024-12-16 09:35',
      sender: '我',
    },
    {
      id: '3',
      type: 'user',
      content: '昨天晚上吃了点甜食，药物是按时服用的',
      timestamp: '2024-12-16 09:40',
    },
    {
      id: '4',
      type: 'doctor',
      content: '甜食确实会影响血糖。建议您严格控制糖分摄入，多监测血糖变化。',
      timestamp: '2024-12-16 09:42',
      sender: '我',
    },
  ],
};

// 患者详情数据（与工作台数据保持一致）
export const patientDetails: Record<string, PatientDetail> = {
  'P001': {
    id: 'P001',
    name: '王高南',
    age: 58,
    gender: '男',
    phone: '138****1234',
    department: '心内科A组',
    doctor: '李医生',
    riskLevel: 'high',
    diagnosis: '连续三夜睡眠心率异常',
    admissionDate: '2024-11-15',
    lastVisit: '2024-12-10',
    nextVisit: '2024-12-25',
  },
  'P002': {
    id: 'P002',
    name: '李明华',
    age: 62,
    gender: '女',
    phone: '139****5678',
    department: '心内科B组',
    doctor: '李医生',
    riskLevel: 'medium',
    diagnosis: '阿司匹林服用依从性下降',
    admissionDate: '2024-10-20',
    lastVisit: '2024-12-08',
    nextVisit: '2024-12-20',
  },
  'P003': {
    id: 'P003',
    name: '张晓红',
    age: 45,
    gender: '女',
    phone: '137****9012',
    department: '心外科A组',
    doctor: '张医生',
    riskLevel: 'low',
    diagnosis: '术后3个月复诊时间到期',
    admissionDate: '2024-09-10',
    lastVisit: '2024-12-05',
    nextVisit: '2024-12-18',
  },
  'P004': {
    id: 'P004',
    name: '刘建国',
    age: 67,
    gender: '男',
    phone: '136****3456',
    department: '心内科A组',
    doctor: '李医生',
    riskLevel: 'medium',
    diagnosis: '血压监测数据异常波动',
    admissionDate: '2024-10-15',
    lastVisit: '2024-12-12',
    nextVisit: '2024-12-28',
  },
  'P005': {
    id: 'P005',
    name: '陈美丽',
    age: 52,
    gender: '女',
    phone: '135****7890',
    department: '康复科',
    doctor: '王医生',
    riskLevel: 'low',
    diagnosis: '康复训练完成度不足50%',
    admissionDate: '2024-11-01',
    lastVisit: '2024-12-14',
    nextVisit: '2024-12-22',
  },
  'P006': {
    id: 'P006',
    name: '陈美丽',
    age: 48,
    gender: '女',
    phone: '134****5678',
    department: '内分泌科',
    doctor: '赵医生',
    riskLevel: 'medium',
    diagnosis: '糖尿病血糖控制不佳',
    admissionDate: '2024-10-25',
    lastVisit: '2024-12-13',
    nextVisit: '2024-12-26',
  },
};

// 导航菜单数据
export const navigationItems = [
  {
    key: 'dashboard',
    icon: 'dashboard',
    label: '工作台',
    path: '/dashboard',
  },
  {
    key: 'patient-management',
    icon: 'team',
    label: '患者管理',
    path: '/patient-management',
  },
  {
    key: 'knowledge-base',
    icon: 'book',
    label: '知识库',
    path: '/knowledge-base',
  },
];
