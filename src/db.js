import Dexie from 'dexie'

export const db = new Dexie('cashlabDB')
db.version(2).stores({
  profile: '++id, name, cashtag, avatar, balance, joined',
  users: '++id, username, name, avatar',
  txs: '++id, from, to, amount, date, userName, avatar'
})

export async function ensureDemo() {
  try {
    const p = await db.profile.count()
    if (p === 0) {
      await db.profile.add({
        name: 'User',
        cashtag: '$user',
        avatar: '',
        balance: 8.00,
        joined: new Date().toISOString()
      })
    }

    const u = await db.users.count()
    if (u === 0) {
      await db.users.bulkAdd([
        { username: '$alice', name: 'Alice', avatar: 'https://api.dicebear.com/4.x/thumbs/svg?seed=Alice' },
        { username: '$bob', name: 'Bob', avatar: 'https://api.dicebear.com/4.x/thumbs/svg?seed=Bob' }
      ])
    }

    console.log('Datos de demo cargados')
  } catch (err) {
    console.error('Error cargando demo:', err)
  }
}
