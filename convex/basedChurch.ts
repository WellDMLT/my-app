import { getAuthUserId } from '@convex-dev/auth/server'
import { mutation, query } from './_generated/server'
import { v } from 'convex/values'

export const getAll = query({
  args: {},
  handler: async (ctx) => {
    const membros = await ctx.db
    .query('basedChurch')
    .collect()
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

export const create = mutation({
  args: {
    nome: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    
    if (!userId) {
      throw new Error("Unauthorized");
    }

    const newChurch = {
      nome: args.nome,
      user: userId,
    }
    const id = await ctx.db.insert('basedChurch', {
      name: newChurch.nome,
      user: newChurch.user,
    })
    return id
  },
})

// export const deleteById = mutation({
//   args: { id: v.id('basedChurch') },
//   handler: async (ctx, args) => {
//     await ctx.db.delete(args.id)
//   },
// })

// export const updateById = mutation({
//   args: {
//     id: v.id('basedChurch'),
//     nome: v.string(),
//   },
//   handler: async (ctx, args) => {
//     await ctx.db.patch(args.id, {
//       nome: args.nome,
//     })
//   },
// })  