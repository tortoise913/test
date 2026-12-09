const test = require('node:test');
const assert = require('node:assert');
const { addTodo, toggleTodo, removeTodo, clearDone, remaining } = require('../todo.js');

test('新增待辦會去除前後空白', () => {
  const list = addTodo([], '  買牛奶  ');
  assert.strictEqual(list.length, 1);
  assert.strictEqual(list[0].text, '買牛奶');
  assert.strictEqual(list[0].done, false);
});

test('空白內容不會被新增', () => {
  assert.deepStrictEqual(addTodo([], '   '), []);
});

test('勾選、刪除與清除已完成', () => {
  let list = addTodo(addTodo([], '寫報告'), '運動');
  list = toggleTodo(list, list[0].id);
  assert.strictEqual(remaining(list), 1);
  list = clearDone(list);
  assert.deepStrictEqual(list.map(x => x.text), ['運動']);
  list = removeTodo(list, list[0].id);
  assert.strictEqual(list.length, 0);
});
