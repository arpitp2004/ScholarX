export const users = [];
export const records = [];
export const posts = [];

let currentId = 1;

export const generateId = () => {
  const id = currentId;
  currentId += 1;
  return String(id);
};

export const resetDb = () => {
  users.length = 0;
  records.length = 0;
  posts.length = 0;
  currentId = 1;
};
