import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(new URL('..', import.meta.url).pathname, 'data');

await fs.mkdir(DATA_DIR, { recursive: true }).catch(() => {});

const fileFor = (collection) => path.join(DATA_DIR, `${collection}.csv`);

const generateId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`;

const readAll = async (collection) => {
  const file = fileFor(collection);
  try {
    const content = await fs.readFile(file, 'utf8');
    if (!content.trim()) return [];
    const lines = content.split('\n').filter(Boolean);
    const rows = lines.map((ln) => {
      const commaIndex = ln.indexOf(',');
      if (commaIndex === -1) return null;
      const id = ln.slice(0, commaIndex);
      const json = ln.slice(commaIndex + 1);
      try {
        const data = JSON.parse(json);
        return { id, ...data };
      } catch (e) {
        return null;
      }
    }).filter(Boolean);
    return rows;
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
};

const writeAll = async (collection, rows) => {
  const file = fileFor(collection);
  const lines = rows.map(r => `${r.id},${JSON.stringify(stripId(r))}`);
  await fs.writeFile(file, lines.join('\n'), 'utf8');
};

const stripId = (obj) => {
  const copy = { ...obj };
  delete copy.id;
  return copy;
};

const matchSimple = (item, query) => {
  if (!query || Object.keys(query).length === 0) return true;
  // support $or with $regex
  if (query.$or && Array.isArray(query.$or)) {
    return query.$or.some(clause => matchSimple(item, clause));
  }
  for (const key of Object.keys(query)) {
    const val = query[key];
    if (val && typeof val === 'object' && val.$regex) {
      const flags = val.$options || '';
      const re = new RegExp(val.$regex, flags.includes('i') ? 'i' : '');
      if (!re.test(String(item[key] || ''))) return false;
    } else {
      if (item[key] == null && val != null) return false;
      if (val != null && String(item[key]) !== String(val)) return false;
    }
  }
  return true;
};

class Query {
  constructor(collection, query) {
    this.collection = collection;
    this.query = query || {};
    this.populates = [];
    this._sort = null;
  }
  populate(pop) {
    this.populates.push(pop);
    return this;
  }
  sort(obj) {
    this._sort = obj;
    return this;
  }
  async then(resolve, reject) {
    try {
      let rows = await readAll(this.collection);
      // rows are objects with id and fields
      rows = rows.filter(r => matchSimple(r, this.query));
      if (this._sort) {
        const [[key, val]] = Object.entries(this._sort).map(e => [e]);
        const [sortKey, sortVal] = Object.entries(this._sort)[0];
        rows.sort((a,b) => {
          const ta = a[sortKey] ? new Date(a[sortKey]) : 0;
          const tb = b[sortKey] ? new Date(b[sortKey]) : 0;
          return sortVal === -1 ? tb - ta : ta - tb;
        });
      }
      // handle populates sequentially
      for (const p of this.populates) {
        const path = p.path;
        const nested = p.populate;
        for (const r of rows) {
          const refId = r[path];
          if (!refId) continue;
          const ref = await findById(p.path === 'company' ? 'companies' : path === 'company' ? 'companies' : path, refId);
          if (ref) r[path] = ref;
          if (nested && r[path]) {
            // nested populate like job.company
            const nestedPath = nested.path;
            const nestedRefId = r[path][nestedPath];
            if (nestedRefId) {
              const nestedRef = await findById(nestedPath === 'company' ? 'companies' : nestedPath, nestedRefId);
              if (nestedRef) r[path][nestedPath] = nestedRef;
            }
          }
        }
      }
      resolve(rows);
    } catch (err) {
      reject(err);
    }
  }
}

const find = (collection, query) => new Query(collection, query);

const findOne = async (collection, query) => {
  const rows = await readAll(collection);
  for (const r of rows) {
    if (matchSimple(r, query)) return r;
  }
  return null;
};

const findById = async (collection, id) => {
  const rows = await readAll(collection);
  return rows.find(r => String(r.id) === String(id)) || null;
};

const create = async (collection, doc) => {
  const rows = await readAll(collection);
  const id = doc.id || generateId();
  const now = new Date().toISOString();
  const record = { id, ...doc, createdAt: now, updatedAt: now };
  rows.push(record);
  await writeAll(collection, rows);
  return record;
};

const updateById = async (collection, id, update) => {
  const rows = await readAll(collection);
  const idx = rows.findIndex(r => String(r.id) === String(id));
  if (idx === -1) return null;
  const now = new Date().toISOString();
  const merged = { ...rows[idx], ...update, updatedAt: now };
  rows[idx] = merged;
  await writeAll(collection, rows);
  return merged;
};

const save = async (collection, obj) => {
  if (!obj.id) return create(collection, obj);
  return updateById(collection, obj.id, obj);
};

export { readAll, writeAll, find, findOne, findById, create, updateById, save };
