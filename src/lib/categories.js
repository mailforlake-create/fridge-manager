export const FOOD_CATEGORIES = [
  '蔬菜','水果','肉类','海鲜','乳制品','饮料','调味料','冷冻食品','零食','服用药品','其他'
]

export const DAILY_CATEGORIES = [
  '清洁用品','洗护用品','厨房用品','纸品','文具','服饰','日用杂货','外敷药品','其他','杂物'
]

export const ALL_CATEGORIES = [...new Set([...FOOD_CATEGORIES, ...DAILY_CATEGORIES])]

export const UNITS = ['个','包','棵','袋','盒','瓶','罐','根','条','块']

export const DAILY_UNITS = ['个','包','瓶','袋','盒','卷','片','套']

export const LOCATIONS = [
  ['fridge','冰箱'],
  ['freezer','冷冻'],
  ['pantry','常温']
]

export const DAILY_LOCATIONS = [
  ['home','家'],
  ['storage','储物间'],
  ['bathroom','浴室']
]

export function isDailyCategory(category) {
  return DAILY_CATEGORIES.includes(category)
}

// 库存列表里当前真正看得到的分类（默认排除已用完/已使用完的物品），
// 避免分类筛选标签里出现点进去什么都没有的空分类
export function getAvailableCategories(items, { showConsumed = false } = {}) {
  return [...new Set(
    (items || [])
      .filter(item => showConsumed || (item.quantity || 0) > (item.consumed_quantity || 0))
      .map(item => item.category)
      .filter(Boolean)
  )]
}
