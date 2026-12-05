export const cache = new Map();
export const database = {
  fetchUser: async (id: string) => {
    console.log(`use ${id} fetched from db`);
    return { id };
  },
};
