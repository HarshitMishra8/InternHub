import * as csvdb from "../utils/csvdb.js";

const collection = 'companies';

const wrap = (rec) => {
  if (!rec) return null;
  rec.save = async function() {
    const updated = await csvdb.save(collection, this);
    Object.assign(this, updated);
    return this;
  };
  return rec;
};

export const Company = {
  findOne: async (q) => wrap(await csvdb.findOne(collection, q)),
  create: async (doc) => wrap(await csvdb.create(collection, doc)),
  findById: async (id) => wrap(await csvdb.findById(collection, id)),
  find: (q) => csvdb.find(collection, q),
  findByIdAndUpdate: async (id, update) => wrap(await csvdb.updateById(collection, id, update))
};