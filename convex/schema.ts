import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'
import { authTables } from '@convex-dev/auth/server'

export default defineSchema({
  ...authTables,
  basedChurch: defineTable({
    name: v.string(),
    user: v.id('users'),
    address: v.optional(
      v.object({
        street: v.string(),
        city: v.string(),
        cep: v.string(),
      }),
    )
  }).index('by_name', ['name']),
  membros: defineTable({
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

    // Dados sobre igreja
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
  }).index('by_basedChurch_id', ['basedChurchId']),
})