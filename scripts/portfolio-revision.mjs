import { createHash } from 'node:crypto'

export function validatePublicSnapshot(value) {
  if (!value || typeof value !== 'object') throw new Error('Missing public content snapshot')
  const snapshot = { projects: {}, logos: {} }
  const fields = {
    projects: ['title', 'category', 'description', 'year', 'href', 'color', 'coverImage', 'liveUrl'],
    logos: ['title', 'category', 'description', 'initials', 'color', 'logoImage'],
  }
  for (const kind of ['projects', 'logos']) for (const locale of ['tr', 'en']) {
    const rows = value[kind]?.[locale]
    if (!Array.isArray(rows) || rows.length > 1000) throw new Error('Invalid public content collection')
    snapshot[kind][locale] = rows.map(row => {
      const result = {}
      for (const field of fields[kind]) {
        if (row[field] === undefined && ['coverImage', 'liveUrl', 'logoImage'].includes(field)) continue
        if (typeof row[field] !== 'string' || row[field].length > 20000) throw new Error('Invalid public content field')
        result[field] = row[field]
      }
      return result
    })
  }
  return snapshot
}

// Hash only fields that the public export consumes, in their display order.
export function portfolioRevision(value) {
  const snapshot = validatePublicSnapshot(value)
  return createHash('sha256').update(JSON.stringify(snapshot)).digest('hex')
}
