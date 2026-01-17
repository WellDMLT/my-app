import { query } from './_generated/server'
import { v } from 'convex/values'

export const getAll = query({
  args: {},
  handler: async (ctx) => {
    const membros = await ctx.db.query('basedChurch').collect()
    return membros
  },
})

export const getById = query({
  args: { id: v.id('basedChurch') },
  handler: async (ctx, args) => {
    return ctx.db
      .query('basedChurch')
      .withIndex('by_id',
        (q) => q.eq('_id', args.id))
  },
})
