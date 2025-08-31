# 医疗机构管理页面

## 概述

医疗机构管理页面是智能慢病康复管理平台的核心模块之一，主要用于医疗集团用户进行多院区/科室的机构筛选和切换。

## 功能特性

### 核心功能
- ✅ 医疗机构选择器 - 支持下拉选择不同的医疗机构
- ✅ 机构统计展示 - 显示在管患者数、医护人员数、本月新增患者等关键指标
- ✅ 机构详情查看 - 展示机构基本信息和科室设置
- ✅ 快速操作入口 - 提供常用功能的快捷访问

### 技术特性
- 🔄 **TDD开发** - 遵循测试驱动开发模式
- 🎯 **TypeScript** - 完整的类型定义和类型安全
- 🎨 **Ant Design** - 使用企业级UI组件库
- 📱 **响应式设计** - 支持不同屏幕尺寸
- ⚡ **性能优化** - 使用React Hooks和useMemo优化
- 🔧 **Mock数据** - 完整的API Mock支持

## 文件结构

```
medical-institution/
├── __tests__/              # 测试文件
│   └── index.test.tsx      # 主页面测试
├── components/             # 组件目录
│   ├── InstitutionSelector.tsx    # 机构选择器
│   ├── InstitutionStats.tsx       # 统计卡片
│   ├── InstitutionDetails.tsx     # 机构详情
│   └── index.ts                   # 组件导出
├── hooks/                  # 自定义Hooks
│   └── useInstitutions.ts  # 机构数据管理Hook
├── _mock.ts               # Mock数据
├── data.d.ts              # 类型定义
├── index.tsx              # 主页面组件
├── service.ts             # API服务
├── style.ts               # 样式定义
└── README.md              # 文档说明
```

## 开发流程（TDD）

### 1. RED阶段 - 编写失败的测试
```typescript
// 编写测试用例，确保测试失败
it('should render medical institution page title', () => {
  render(<MedicalInstitution />);
  expect(screen.getByText('医疗机构管理')).toBeInTheDocument();
});
```

### 2. GREEN阶段 - 实现基础功能
```typescript
// 创建基础组件使测试通过
const MedicalInstitution: React.FC = () => {
  return <PageContainer title="医疗机构管理" />;
};
```

### 3. REFACTOR阶段 - 重构优化
```typescript
// 提取自定义Hook，优化性能和代码结构
const useInstitutions = () => {
  // 状态管理和业务逻辑
};
```

## 使用方法

### 1. 访问页面
导航到 `/medical-institution` 路径即可访问医疗机构管理页面。

### 2. 切换机构
1. 点击页面右上角的机构选择器
2. 从下拉列表中选择目标机构
3. 页面会自动更新显示所选机构的信息

### 3. 查看统计
页面会自动显示当前选中机构的关键统计信息：
- 在管患者数
- 医护人员数  
- 本月新增患者
- 床位使用率

### 4. 查看详情
在机构详情区域可以查看：
- 机构基本信息（名称、地址、电话等）
- 科室设置信息

## API接口

### 获取机构列表
```
GET /api/medical-institutions
```

### 获取机构详情
```
GET /api/medical-institutions/:id
```

### 更新机构信息
```
PUT /api/medical-institutions/:id
```

## 样式主题

页面采用白蓝主色调，符合医疗行业的专业感要求：
- 主色调：蓝色系（#1890ff）
- 辅助色：绿色（#52c41a）、橙色（#fa8c16）、紫色（#722ed1）
- 背景色：浅灰色系
- 卡片阴影和圆角设计

## 测试

运行测试：
```bash
npm test -- --testPathPatterns=medical-institution
```

## 未来扩展

- [ ] 添加机构编辑功能
- [ ] 支持机构状态管理（启用/禁用）
- [ ] 添加机构性能分析图表
- [ ] 支持批量操作
- [ ] 添加机构对比功能
