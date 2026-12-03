import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DB_CONNECTION } from '../../db/db.module';
import * as schema from '../../db/schema';
import { eq, ilike, or, and, sql, desc, ne } from 'drizzle-orm';

export interface JobFilters {
  skip?: number;
  take?: number;
  search?: string;
  countryId?: string;
  categoryId?: string;
  jobType?: 'Full-time' | 'Contract' | 'Part-time';
  status?: 'draft' | 'active' | 'expired' | 'closed';
  featured?: boolean;
}

@Injectable()
export class JobRepository {
  constructor(
    @Inject(DB_CONNECTION)
    private readonly db: NodePgDatabase<typeof schema>,
  ) {}

  private buildConditions(params?: JobFilters) {
    const conditions = [];

    if (params?.search) {
      conditions.push(
        or(
          ilike(schema.jobs.title, `%${params.search}%`),
          ilike(schema.jobs.company, `%${params.search}%`),
          ilike(schema.jobs.ltNumber, `%${params.search}%`),
        ),
      );
    }
    if (params?.countryId) {
      conditions.push(eq(schema.jobs.countryId, params.countryId));
    }
    if (params?.categoryId) {
      conditions.push(eq(schema.jobs.categoryId, params.categoryId));
    }
    if (params?.jobType) {
      conditions.push(eq(schema.jobs.jobType, params.jobType));
    }
    if (params?.status) {
      conditions.push(eq(schema.jobs.status, params.status));
    }
    if (params?.featured !== undefined) {
      conditions.push(eq(schema.jobs.featured, params.featured));
    }

    return conditions.length > 0 ? and(...conditions) : undefined;
  }

  private withRelations() {
    return {
      country: {
        id: schema.jobCountries.id,
        name: schema.jobCountries.name,
        code: schema.jobCountries.code,
        flagEmoji: schema.jobCountries.flagEmoji,
        imageKey: schema.jobCountries.imageKey,
        region: schema.jobCountries.region,
      },
      category: {
        id: schema.jobCategories.id,
        name: schema.jobCategories.name,
        icon: schema.jobCategories.icon,
      },
    };
  }

  async create(data: typeof schema.jobs.$inferInsert) {
    const [job] = await this.db.insert(schema.jobs).values(data).returning();
    return this.findById(job.id);
  }

  async findById(id: string) {
    const rel = this.withRelations();
    const [row] = await this.db
      .select({ job: schema.jobs, country: rel.country, category: rel.category })
      .from(schema.jobs)
      .leftJoin(schema.jobCountries, eq(schema.jobs.countryId, schema.jobCountries.id))
      .leftJoin(schema.jobCategories, eq(schema.jobs.categoryId, schema.jobCategories.id))
      .where(eq(schema.jobs.id, id));

    if (!row) return null;
    return { ...row.job, country: row.country?.id ? row.country : undefined, category: row.category?.id ? row.category : undefined };
  }

  async findBySlug(slug: string) {
    const rel = this.withRelations();
    const [row] = await this.db
      .select({ job: schema.jobs, country: rel.country, category: rel.category })
      .from(schema.jobs)
      .leftJoin(schema.jobCountries, eq(schema.jobs.countryId, schema.jobCountries.id))
      .leftJoin(schema.jobCategories, eq(schema.jobs.categoryId, schema.jobCategories.id))
      .where(eq(schema.jobs.slug, slug));

    if (!row) return null;
    return { ...row.job, country: row.country?.id ? row.country : undefined, category: row.category?.id ? row.category : undefined };
  }

  async findAll(params?: JobFilters) {
    const rel = this.withRelations();
    const rows = await this.db
      .select({ job: schema.jobs, country: rel.country, category: rel.category })
      .from(schema.jobs)
      .leftJoin(schema.jobCountries, eq(schema.jobs.countryId, schema.jobCountries.id))
      .leftJoin(schema.jobCategories, eq(schema.jobs.categoryId, schema.jobCategories.id))
      .where(this.buildConditions(params))
      .orderBy(desc(schema.jobs.createdAt))
      .limit(params?.take || 10)
      .offset(params?.skip || 0);

    return rows.map((row) => ({
      ...row.job,
      country: row.country?.id ? row.country : undefined,
      category: row.category?.id ? row.category : undefined,
    }));
  }

  async count(params?: JobFilters) {
    const [result] = await this.db
      .select({ count: sql<number>`count(*)` })
      .from(schema.jobs)
      .where(this.buildConditions(params));

    return Number(result.count);
  }

  async findSimilar(job: { id: string; countryId: string }, take = 3) {
    const rel = this.withRelations();
    const rows = await this.db
      .select({ job: schema.jobs, country: rel.country, category: rel.category })
      .from(schema.jobs)
      .leftJoin(schema.jobCountries, eq(schema.jobs.countryId, schema.jobCountries.id))
      .leftJoin(schema.jobCategories, eq(schema.jobs.categoryId, schema.jobCategories.id))
      .where(
        and(
          eq(schema.jobs.countryId, job.countryId),
          eq(schema.jobs.status, 'active'),
          ne(schema.jobs.id, job.id),
        ),
      )
      .orderBy(desc(schema.jobs.createdAt))
      .limit(take);

    return rows.map((row) => ({
      ...row.job,
      country: row.country?.id ? row.country : undefined,
      category: row.category?.id ? row.category : undefined,
    }));
  }

  async countActiveByCountry() {
    const rows = await this.db
      .select({
        countryId: schema.jobs.countryId,
        count: sql<number>`count(*)`,
      })
      .from(schema.jobs)
      .where(eq(schema.jobs.status, 'active'))
      .groupBy(schema.jobs.countryId);

    return rows.map((row) => ({ countryId: row.countryId, count: Number(row.count) }));
  }

  async update(id: string, data: Partial<typeof schema.jobs.$inferInsert>) {
    await this.db
      .update(schema.jobs)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(schema.jobs.id, id))
      .returning();

    return this.findById(id);
  }

  async delete(id: string) {
    const [job] = await this.db
      .delete(schema.jobs)
      .where(eq(schema.jobs.id, id))
      .returning();

    return job;
  }
}
