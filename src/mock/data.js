export const users = [
  {
    id: 'u-100',
    name: '林知遥',
    title: '产品设计师',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&w=120&q=80'
  },
  {
    id: 'u-101',
    name: '周昱',
    title: '增长负责人',
    avatar: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=facearea&w=120&q=80'
  },
  {
    id: 'u-102',
    name: '周婉',
    title: '内容运营',
    avatar: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=facearea&w=120&q=80'
  },
  {
    id: 'u-103',
    name: '王赫',
    title: '架构师',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&w=120&q=80'
  }
]

export const groups = [
  {
    id: 'g-200',
    name: '新功能体验组',
    memberCount: 42
  },
  {
    id: 'g-201',
    name: '增长共创群',
    memberCount: 18
  }
]

export const communities = [
  {
    id: 'c-301',
    name: 'AI 工具观察',
    memberCount: 6800
  },
  {
    id: 'c-302',
    name: '产品设计复盘',
    memberCount: 3200
  }
]

export const contentItems = [
  {
    id: 'content-1',
    title: '把“分享”做成第二增长引擎：内容流转策略',
    author: '顾念',
    cover: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80',
    tags: ['增长策略', '内容分发', '社交裂变'],
    updatedAt: '2024-05-12 18:24',
    summary:
      '一套从分享动机、渠道策略到传播闭环的数据化方法论，帮助内容在产品内部与站外同步扩散。',
    sections: [
      {
        title: '核心洞察',
        body:
          '分享行为源自“节省时间 + 情感表达 + 社交货币”。产品要在动机被触发时提供最短路径。'
      },
      {
        title: '渠道策略',
        body:
          '站内要减少选择焦虑，站外要简化链接携带信息，保持可追踪。'
      },
      {
        title: '增长闭环',
        body:
          '落地页是二次转化的关键，用局部内容 + 强 CTA 驱动 App 安装。'
      }
    ],
    stats: {
      reads: 12840,
      shares: 942,
      saves: 311
    }
  }
]

export const shareRecords = [
  {
    id: 'share-500',
    contentId: 'content-1',
    sharerId: 'u-100',
    channel: 'inside_friend',
    createdAt: '2024-05-13 09:12',
    note: '这个适合本周分享目标。'
  },
  {
    id: 'share-501',
    contentId: 'content-1',
    sharerId: 'u-101',
    channel: 'external',
    createdAt: '2024-05-14 11:38',
    note: ''
  }
]

export const shareChannels = [
  {
    key: 'inside_friend',
    label: '好友',
    description: '站内好友单聊'
  },
  {
    key: 'inside_group',
    label: '群',
    description: '站内群聊'
  },
  {
    key: 'community',
    label: '社区',
    description: '站内社区'
  },
  {
    key: 'external',
    label: '站外',
    description: '生成分享链接'
  },
  {
    key: 'copy',
    label: '复制链接',
    description: '复制分享链接'
  }
]
