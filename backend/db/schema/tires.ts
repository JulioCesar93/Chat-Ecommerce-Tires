import {
  integer,
  numeric,
  pgTable,
  timestamp,
  uuid,
  varchar,
  text,
} from "drizzle-orm/pg-core";

/**
 * MARCAS
 */
export const brands = pgTable("brands", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 80 }).notNull(),
  qualityCategory: varchar("quality_category", { length: 30 }).notNull(), // premium, intermediario, etc

  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

/**
 * MODELOS DE PNEU
 */
export const tireModels = pgTable("tire_models", {
  id: uuid("id").defaultRandom().primaryKey(),
  brandId: uuid("brand_id")
    .notNull()
    .references(() => brands.id),

  name: varchar("name", { length: 120 }).notNull(),

  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

/**
 * MEDIDAS DOS PNEUS
 */
export const tireSizes = pgTable("tire_sizes", {
  id: uuid("id").defaultRandom().primaryKey(),

  modelId: uuid("model_id")
    .notNull()
    .references(() => tireModels.id),

  size: varchar("size", { length: 20 }).notNull(), // ex: 90/90-18
  type: varchar("type", { length: 20 }).notNull(), // dianteiro | traseiro

  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

/**
 * PREÇO MÉDIO POR MEDIDA
 */
export const tirePrices = pgTable("tire_prices", {
  id: uuid("id").defaultRandom().primaryKey(),

  tireSizeId: uuid("tire_size_id")
    .notNull()
    .references(() => tireSizes.id),

  averagePrice: numeric("average_price", {
    precision: 10,
    scale: 2,
  }).notNull(),

  referenceDate: varchar("reference_date", { length: 7 }), // "2026-03"

  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

/**
 * FAIXA DE PREÇO POR CATEGORIA
 */
export const priceRanges = pgTable("price_ranges", {
  id: uuid("id").defaultRandom().primaryKey(),

  category: varchar("category", { length: 30 }).notNull(), // baixo_custo, intermediario, premium

  minPrice: integer("min_price").notNull(),
  maxPrice: integer("max_price").notNull(),
});

/**
 * REGRAS DE RECOMENDAÇÃO
 */
export const usageRecommendations = pgTable("usage_recommendations", {
  id: uuid("id").defaultRandom().primaryKey(),

  usageType: varchar("usage_type", { length: 30 }).notNull(), // trabalho, urbano, performance

  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

/**
 * RELAÇÃO USO -> MARCAS
 */
export const usageBrandRelations = pgTable("usage_brand_relations", {
  id: uuid("id").defaultRandom().primaryKey(),

  usageId: uuid("usage_id")
    .notNull()
    .references(() => usageRecommendations.id),

  brandId: uuid("brand_id")
    .notNull()
    .references(() => brands.id),
});