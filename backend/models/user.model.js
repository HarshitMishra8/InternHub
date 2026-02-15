import mongoose from "mongoose";

import * as csvdb from "../utils/csvdb.js";

const collection = 'users';

const wrap = (rec) => {
    if (!rec) return null;
    // add save method
    rec.save = async function() {
        const updated = await csvdb.save(collection, this);
        Object.assign(this, updated);
        return this;
    };
    return rec;
};

export const User = {
    findOne: async (q) => {
        const r = await csvdb.findOne(collection, q);
        return wrap(r);
    },
    create: async (doc) => {
        const r = await csvdb.create(collection, doc);
        return wrap(r);
    },
    findById: async (id) => {
        const r = await csvdb.findById(collection, id);
        return wrap(r);
    },
    find: (q) => csvdb.find(collection, q),
    findByIdAndUpdate: async (id, update) => {
        const r = await csvdb.updateById(collection, id, update);
        return wrap(r);
    }
};