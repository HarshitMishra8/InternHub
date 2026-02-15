import * as csvdb from "../utils/csvdb.js";

const collection = 'applications';

const wrap = (rec) => {
    if (!rec) return null;
    rec.save = async function() {
        const updated = await csvdb.save(collection, this);
        Object.assign(this, updated);
        return this;
    };
    return rec;
};

export const Application = {
    findOne: async (q) => wrap(await csvdb.findOne(collection, q)),
    create: async (doc) => wrap(await csvdb.create(collection, doc)),
    find: (q) => csvdb.find(collection, q),
    findById: async (id) => wrap(await csvdb.findById(collection, id))
};