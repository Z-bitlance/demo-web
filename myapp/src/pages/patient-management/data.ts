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
