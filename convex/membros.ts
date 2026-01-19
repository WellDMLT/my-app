import { query, mutation } from './_generated/server'
import { v } from 'convex/values'

// Retorna todos os membros
export const getAll = query({
  args: {},
  handler: async (ctx) => {
    const membros = await ctx.db.query('membros').collect()
    return membros
  },
})

// Retorna membros filtrados por igreja
export const getByChurch = query({
  args: { basedChurchId: v.id('basedChurch') },
  handler: async (ctx, args) => {
    const membros = await ctx.db
      .query('membros')
      .withIndex('by_basedChurch_id', (q) => 
        q.eq('basedChurchId', args.basedChurchId)
      )
      .collect()
    return membros
  },
})

// Retorna um membro específico por ID
export const getById = query({
  args: { id: v.id('membros') },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id)
  },
})

// Cria um novo membro
export const create = mutation({
  args: {
    basedChurchId: v.id('basedChurch'),
    nome: v.string(),
    sobrenome: v.optional(v.string()),
    genero: v.union(v.literal('feminino'), v.literal('masculino')),
    cel: v.optional(v.string()),
    tel: v.optional(v.string()),
    email: v.optional(v.string()),
    dataNascimento: v.string(),
    naturalDe: v.optional(v.string()),
    rg: v.string(),
    orgExp: v.optional(v.string()),
    cpf: v.optional(v.string()),
    estadoCivil: v.union(
      v.literal('solteiro(a)'),
      v.literal('casado(a)'),
      v.literal('divorciado(a)'),
      v.literal('viuvo(a)'),
      v.literal('separado(a)'),
    ),
    conjugue: v.optional(v.string()),
    endereco: v.object({
      cep: v.string(),
      logradouro: v.string(),
      numero: v.string(),
      complemento: v.string(),
      bairro: v.string(),
      cidade: v.string(),
      estado: v.string(),
    }),
    dataBatismo: v.optional(v.string()),
    igreja: v.optional(v.string()),
    igrejaAnterior: v.optional(v.string()),
    pastor: v.optional(v.string()),
    cargoExcercido: v.optional(v.string()),
    desejaExcecerFuncaoNaIgreja: v.optional(v.boolean()),
    talentos: v.optional(v.string()),
    tipo: v.union(
      v.literal('membro'),
      v.literal('congregante'),
      v.literal('frequentador'),
    ),
    aceitoPor: v.union(
      v.literal('batismo'),
      v.literal('adesao'),
      v.literal('transferencia'),
      v.literal('aclamacao'),
    ),
  },
  handler: async (ctx, args) => {
    const membroId = await ctx.db.insert('membros', args)
    return membroId
  },
})

// Atualiza um membro existente
export const update = mutation({
  args: {
    id: v.id('membros'),
    basedChurchId: v.optional(v.id('basedChurch')),
    nome: v.optional(v.string()),
    sobrenome: v.optional(v.string()),
    genero: v.optional(v.union(v.literal('feminino'), v.literal('masculino'))),
    cel: v.optional(v.string()),
    tel: v.optional(v.string()),
    email: v.optional(v.string()),
    dataNascimento: v.optional(v.string()),
    naturalDe: v.optional(v.string()),
    rg: v.optional(v.string()),
    orgExp: v.optional(v.string()),
    cpf: v.optional(v.string()),
    estadoCivil: v.optional(v.union(
      v.literal('solteiro(a)'),
      v.literal('casado(a)'),
      v.literal('divorciado(a)'),
      v.literal('viuvo(a)'),
      v.literal('separado(a)'),
    )),
    conjugue: v.optional(v.string()),
    endereco: v.optional(v.object({
      cep: v.string(),
      logradouro: v.string(),
      numero: v.string(),
      complemento: v.string(),
      bairro: v.string(),
      cidade: v.string(),
      estado: v.string(),
    })),
    dataBatismo: v.optional(v.string()),
    igreja: v.optional(v.string()),
    igrejaAnterior: v.optional(v.string()),
    pastor: v.optional(v.string()),
    cargoExcercido: v.optional(v.string()),
    desejaExcecerFuncaoNaIgreja: v.optional(v.boolean()),
    talentos: v.optional(v.string()),
    tipo: v.optional(v.union(
      v.literal('membro'),
      v.literal('congregante'),
      v.literal('frequentador'),
    )),
    aceitoPor: v.optional(v.union(
      v.literal('batismo'),
      v.literal('adesao'),
      v.literal('transferencia'),
      v.literal('aclamacao'),
    )),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args
    await ctx.db.patch(id, updates)
    return id
  },
})

// Deleta um membro
export const remove = mutation({
  args: { id: v.id('membros') },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id)
    return args.id
  },
})
