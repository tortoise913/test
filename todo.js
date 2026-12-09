// 待辦清單的核心邏輯：純函式，方便測試
function addTodo(todos, text) {
  const t = String(text ?? '').trim();
  if (!t) return todos;
  return [...todos, { id: Date.now() + Math.random(), text: t, done: false }];
}
function toggleTodo(todos, id) {
  return todos.map(x => (x.id === id ? { ...x, done: !x.done } : x));
}
function removeTodo(todos, id) {
  return todos.filter(x => x.id !== id);
}
function clearDone(todos) {
  return todos.filter(x => !x.done);
}
function remaining(todos) {
  return todos.filter(x => !x.done).length;
}
const api = { addTodo, toggleTodo, removeTodo, clearDone, remaining };
if (typeof module !== 'undefined') module.exports = api;
else window.Todo = api;
