import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DB_CONNECTION } from '../../db/db.module';
import * as schema from '../../db/schema';
import { eq, ilike, and, sql } from 'drizzle-orm';

@Injectable()
export class JobCountryRepository {
  constructor(
    @Inject(DB_CONNECTION)
    private readonly db: NodePgDatabase<typeof schema>,
  ) {}

  async create(data: typeof schema.jobCountries.$inferInsert) {
    const [row] = await this.db.insert(schema.jobCountries).values(data).returning();
    return row;
  }

  async findById(id: string) {
    const [row] = await this.db
      .select()
      .from(schema.jobCountries)
      .where(eq(schema.jobCountries.id, id));
    return row || null;
  }

  async findAll(params?: { skip?: number; take?: number; search?: string; isActive?: boolean }) {
    const conditions = [];
    if (params?.search) {
      conditions.push(ilike(schema.jobCountries.name, `%${params.search}%`));
    }
    if (params?.isActive !== undefined) {
      conditions.push(eq(schema.jobCountries.isActive, params.isActive));
    }
    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    return this.db
      .select()
      .from(schema.jobCountries)
      .where(whereClause)
      .orderBy(schema.jobCountries.sortOrder)
      .limit(params?.take || 10)
      .offset(params?.skip || 0);
  }

  async count(params?: { search?: string; isActive?: boolean }) {
    const conditions = [];
    if (params?.search) {
      conditions.push(ilike(schema.jobCountries.name, `%${params.search}%`));
    }
    if (params?.isActive !== undefined) {
      conditions.push(eq(schema.jobCountries.isActive, params.isActive));
    }
    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    const [result] = await this.db
      .select({ count: sql<number>`count(*)` })
      .from(schema.jobCountries)
      .where(whereClause);
    return Number(result.count);
  }

  async update(id: string, data: Partial<typeof schema.jobCountries.$inferInsert>) {
    const [row] = await this.db
      .update(schema.jobCountries)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(schema.jobCountries.id, id))
      .returning();
    return row;
  }

  async delete(id: string) {
    const [row] = await this.db
      .delete(schema.jobCountries)
      .where(eq(schema.jobCountries.id, id))
      .returning();
    return row;
  }
}
