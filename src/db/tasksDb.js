// Mọi câu lệnh SQL nằm trong tập tin này. Giá trị luôn truyền qua dấu ? để tránh SQL injection
import * as SQLite from 'expo-sqlite';

let opening = null;

// Mở cơ sở dữ liệu một lần và tạo bảng nếu chưa có
const getDb = () => {
  opening ??= (async () => {
    const db = await SQLite.openDatabaseAsync('tasks.db');
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
      );
    `);
    return db;
  })();
  // Mở lỗi thì lần sau được thử lại
  opening.catch(() => { opening = null; });
  return opening;
};

// Việc chưa xong nằm trước, trong mỗi nhóm việc mới nằm trước
export const getTasks = async () => {
  const db = await getDb();
  return db.getAllAsync('SELECT * FROM tasks ORDER BY completed, id DESC');
};

export const addTask = async (title) => {
  const db = await getDb();
  await db.runAsync('INSERT INTO tasks (title, completed, created_at) VALUES (?, 0, ?)', title, new Date().toISOString());
};

export const renameTask = async (id, title) => {
  const db = await getDb();
  await db.runAsync('UPDATE tasks SET title = ? WHERE id = ?', title, id);
};

export const setCompleted = async (id, completed) => {
  const db = await getDb();
  await db.runAsync('UPDATE tasks SET completed = ? WHERE id = ?', completed ? 1 : 0, id);
};

export const removeTask = async (id) => {
  const db = await getDb();
  await db.runAsync('DELETE FROM tasks WHERE id = ?', id);
};
