// scripts/data/actor-character-model.js — v0.7.2
// Foundry V12 TypeDataModel para Personagem (type: "character")

import { getArchetype } from "../archetypes.js";

export class GambiarraCharacterModel extends foundry.abstract.TypeDataModel {
  /** @override */
  static defineSchema() {
    const { fields } = foundry.data;

    return {
      attributes: new fields.SchemaField({
        corpo: new fields.SchemaField({
          value: new fields.NumberField({ required: true, initial: 2, integer: true, min: 0 }),
        }),
        mente: new fields.SchemaField({
          value: new fields.NumberField({ required: true, initial: 2, integer: true, min: 0 }),
        }),
        coracao: new fields.SchemaField({
          value: new fields.NumberField({ required: true, initial: 2, integer: true, min: 0 }),
        }),
      }),

      meta: new fields.SchemaField({
        arquetipoKey: new fields.StringField({ required: false, initial: "", blank: true }),
        arquetipoNome: new fields.StringField({ required: false, initial: "", blank: true }),
        arquetipoIcon: new fields.StringField({ required: false, initial: "", blank: true }),
        arquetipoDescricao: new fields.StringField({ required: false, initial: "", blank: true }),

        // Campos de identidade/pedagogia do arquétipo (preservados no banco do Foundry V12)
        arquetipoComoAjuda: new fields.StringField({ required: false, initial: "", blank: true }),
        arquetipoQuandoBrilha: new fields.StringField({ required: false, initial: "", blank: true }),
        arquetipoPoderSugerido: new fields.StringField({ required: false, initial: "", blank: true }),
        arquetipoTagline: new fields.StringField({ required: false, initial: "", blank: true }),
        arquetipoItemInicial: new fields.StringField({ required: false, initial: "", blank: true }),

        // Toggle: somente GM usa na ficha para liberar edição
        modoLivre: new fields.BooleanField({ required: true, initial: false }),
      }),
    };
  }

  /**
   * Hidrata automaticamente personagens já existentes no mundo que possuam
   * arquetipoKey mas tenham perdido os campos extras nas versões anteriores.
   * @override
   */
  static migrateData(source) {
    const s = source ?? {};
    const meta = (s.meta = s.meta ?? {});

    if (meta.arquetipoKey) {
      const arch = getArchetype(meta.arquetipoKey);
      if (arch) {
        meta.arquetipoNome = meta.arquetipoNome || arch.nome;
        meta.arquetipoIcon = meta.arquetipoIcon || arch.icon;
        meta.arquetipoDescricao = meta.arquetipoDescricao || arch.descricao;
        meta.arquetipoComoAjuda = meta.arquetipoComoAjuda || arch.comoAjuda || "";
        meta.arquetipoQuandoBrilha = meta.arquetipoQuandoBrilha || arch.quandoBrilha || "";
        meta.arquetipoPoderSugerido = meta.arquetipoPoderSugerido || arch.poderSugerido || "";
        meta.arquetipoTagline = meta.arquetipoTagline || arch.tagline || "";
        meta.arquetipoItemInicial = meta.arquetipoItemInicial || arch.itemInicial || "";
      }
    }

    return s;
  }
}