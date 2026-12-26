import test from 'node:test'
import assert from 'node:assert/strict'
import {
  FOOD_CATEGORIES,
  DAILY_CATEGORIES,
  ALL_CATEGORIES,
  isDailyCategory,
  getAvailableCategories
} from '../src/lib/categories.js'

test('ALL_CATEGORIES should not contain duplicate values', () => {
  const uniqueCount = new Set(ALL_CATEGORIES).size
  assert.equal(uniqueCount, ALL_CATEGORIES.length)
})

test('ALL_CATEGORIES should contain all food and daily categories', () => {
  for (const category of [...FOOD_CATEGORIES, ...DAILY_CATEGORIES]) {
    assert.equal(ALL_CATEGORIES.includes(category), true)
  }
})

test('isDailyCategory should classify daily and food categories correctly', () => {
  assert.equal(isDailyCategory('清洁用品'), true)
  assert.equal(isDailyCategory('蔬菜'), false)
  assert.equal(isDailyCategory('不存在分类'), false)
})

test('getAvailableCategories hides categories whose items are all consumed', () => {
  const items = [
    { category: '蔬菜', quantity: 2, consumed_quantity: 0 },
    { category: '甜品', quantity: 1, consumed_quantity: 1 },
    { category: '快速食品', quantity: 3, consumed_quantity: 5 },
    { category: '肉类', quantity: 1, consumed_quantity: 0 },
    { category: '甜品', quantity: 2, consumed_quantity: 2 },
  ]
  assert.deepEqual(getAvailableCategories(items), ['蔬菜', '肉类'])
})

test('getAvailableCategories keeps consumed categories when showConsumed is on', () => {
  const items = [
    { category: '蔬菜', quantity: 2, consumed_quantity: 0 },
    { category: '甜品', quantity: 1, consumed_quantity: 1 },
  ]
  assert.deepEqual(getAvailableCategories(items, { showConsumed: true }), ['蔬菜', '甜品'])
})

test('getAvailableCategories ignores blank categories, missing quantities and empty input', () => {
  const items = [
    { category: '', quantity: 1, consumed_quantity: 0 },
    { category: null, quantity: 1, consumed_quantity: 0 },
    { category: '其他' },
    { category: '文具', quantity: 1 },
  ]
  // 没有 consumed_quantity 视为未用完；quantity 缺失则视为已用完
  assert.deepEqual(getAvailableCategories(items), ['文具'])
  assert.deepEqual(getAvailableCategories(items, { showConsumed: true }), ['其他', '文具'])
  assert.deepEqual(getAvailableCategories([]), [])
  assert.deepEqual(getAvailableCategories(null), [])
})
