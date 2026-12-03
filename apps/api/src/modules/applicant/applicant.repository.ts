import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DB_CONNECTION } from '../../db/db.module';
import * as schema from '../../db/schema';
import { eq, ilike, or, and, sql, desc } from 'drizzle-orm';

export interface ApplicantFilters {
  skip?: number;
  take?: number;
  search?: string;
  status?: 'new' | 'shortlisted' | 'screening' | 'medical' | 'visa' | 'deployed' | 'rejected';
  jobId?: string;
}

@Injectable()
export class ApplicantRepository {
  constructor(
    @Inject(DB_CONNECTION)
    private readonly db: NodePgDatabase<typeof schema>,
  ) {}

  private buildConditions(params?: ApplicantFilters) {
    const conditions = [];

    if (params?.search) {
      conditions.push(
        or(
          ilike(schema.applicants.fullName, `%${params.search}%`),
          ilike(schema.applicants.phone, `%${params.search}%`),
          ilike(schema.applicants.email, `%${params.search}%`),
        ),
      );
    }
    if (params?.status) {
      conditions.push(eq(schema.applicants.status, params.status));
    }
    if (params?.jobId) {
      conditions.push(eq(schema.applicants.jobId, params.jobId));
    }

    return conditions.length > 0 ? and(...conditions) : undefined;
  }

  async create(data: typeof schema.applicants.$inferInsert) {
    const [applicant] = await this.db.insert(schema.applicants).values(data).returning();
    return applicant;
  }

  async findById(id: string) {
    const [row] = await this.db
      .select({
        applicant: schema.applicants,
        job: {
          id: schema.jobs.id,
          title: schema.jobs.title,
          slug: schema.jobs.slug,
          company: schema.jobs.company,
        },
      })
      .from(schema.applicants)
      .leftJoin(schema.jobs, eq(schema.applicants.jobId, schema.jobs.id))
      .where(eq(schema.applicants.id, id));

    if (!row) return null;
    return { ...row.applicant, job: row.job?.id ? row.job : undefined };
  }

  async findAll(params?: ApplicantFilters) {
    const rows = await this.db
      .select({
        applicant: schema.applicants,
        job: {
          id: schema.jobs.id,
          title: schema.jobs.title,
          slug: schema.jobs.slug,
          company: schema.jobs.company,
        },
      })
      .from(schema.applicants)
      .leftJoin(schema.jobs, eq(schema.applicants.jobId, schema.jobs.id))
      .where(this.buildConditions(params))
      .orderBy(desc(schema.applicants.createdAt))
      .limit(params?.take || 10)
      .offset(params?.skip || 0);

    return rows.map((row) => ({
      ...row.applicant,
      job: row.job?.id ? row.job : undefined,
    }));
  }

  async count(params?: ApplicantFilters) {
    const [result] = await this.db
      .select({ count: sql<number>`count(*)` })
      .from(schema.applicants)
      .where(this.buildConditions(params));

    return Number(result.count);
  }

  async update(id: string, data: Partial<typeof schema.applicants.$inferInsert>) {
    const [applicant] = await this.db
      .update(schema.applicants)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(schema.applicants.id, id))
      .returning();

    return applicant;
  }

  async delete(id: string) {
    const [applicant] = await this.db
      .delete(schema.applicants)
      .where(eq(schema.applicants.id, id))
      .returning();

    return applicant;
  }
}
