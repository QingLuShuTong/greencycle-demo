// 静态数据：四分类、科普内容、积分规则、商城商品、绿色倡议

export const CATEGORIES = [
  {
    key: 'recycle',
    name: '可回收物',
    color: '#3f7fb5',
    bin: '蓝色桶',
    rate: '10 积分 / kg',
    desc: '适宜回收利用和资源化利用的生活废弃物，经过再加工可以成为生产原料。',
    items: ['废纸箱', '塑料瓶', '易拉罐', '旧书本', '玻璃瓶', '旧衣物', '快递纸袋'],
    tips: '倒空瓶内液体、压扁纸箱再投放，脏污严重的纸类不算可回收。',
  },
  {
    key: 'kitchen',
    name: '厨余垃圾',
    color: '#2f9e6e',
    bin: '绿色桶',
    rate: '5 积分 / 次',
    desc: '易腐烂的、含有机质的生活废弃物，经处理后可以转化为肥料或沼气。',
    items: ['剩饭剩菜', '果皮果核', '菜叶菜根', '蛋壳', '茶叶渣', '过期食品'],
    tips: '沥干水分再投放，塑料袋、餐盒等包装物属于其他垃圾。',
  },
  {
    key: 'harmful',
    name: '有害垃圾',
    color: '#c9553f',
    bin: '红色桶',
    rate: '3 积分 / 次',
    desc: '对人体健康或者自然环境造成直接或潜在危害的生活废弃物。',
    items: ['废电池', '过期药品', '灯管灯泡', '油漆桶', '杀虫剂', '水银温度计'],
    tips: '轻放、单独投放，药品请连同包装一起投放，不要拆散。',
  },
  {
    key: 'other',
    name: '其他垃圾',
    color: '#7b8794',
    bin: '灰色桶',
    rate: '2 积分 / 次',
    desc: '除可回收物、厨余垃圾、有害垃圾以外的其他生活废弃物。',
    items: ['用过的纸巾', '陶瓷碎片', '烟头', '一次性餐具', '大骨头', '猫砂'],
    tips: '难以判别时先投其他垃圾，避免污染整桶可回收物。',
  },
]

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.key, c]))

// 积分结算规则：可回收按重量，其余按次
export const POINT_RULE = {
  recycle: { perKg: 10 },
  kitchen: { perTime: 5 },
  harmful: { perTime: 3 },
  other: { perTime: 2 },
}

// 减碳系数 kgCO2e / kg
export const CARBON_FACTOR = { recycle: 1.6, kitchen: 0.35, harmful: 0.1, other: 0.05 }

export const GOODS = [
  { id: 'g1', name: '环保帆布袋', points: 200, stock: 32, tag: '校园限定', color: '#2f9e6e' },
  { id: 'g2', name: '食堂咖啡券', points: 150, stock: 58, tag: '热门', color: '#a9743f' },
  { id: 'g3', name: '洗衣液 1kg', points: 320, stock: 21, tag: '生活', color: '#3f7fb5' },
  { id: 'g4', name: '中性笔三支装', points: 90, stock: 120, tag: '文具', color: '#5c6b73' },
  { id: 'g5', name: '多肉小盆栽', points: 400, stock: 12, tag: '绿色', color: '#4f9d55' },
  { id: 'g6', name: '视频会员月卡', points: 800, stock: 8, tag: '虚拟', color: '#8a5cae' },
]

export const SLOGANS = [
  '一个塑料瓶降解需要 450 年，投对桶只用 3 秒',
  '本周校园可回收物累计减碳 126.8 kg',
  '分类投放正确率每提高 10%，清运成本下降约 8%',
  '积分可以换东西，分类的习惯换不回来',
]

export const DEVICE = {
  code: 'GC-A1-0327',
  name: '雅涵苑 1 号楼 · 东门投放点',
  protocol: 'MQTT / 4G（银尔达模组）',
  distance: 32,
}

export const TASKS = {
  checkinPoints: 5,
  weekTarget: 3,
  weekPoints: 20,
}
