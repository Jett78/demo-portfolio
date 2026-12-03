import { Injectable, Inject } from '@nestjs/common';
import { DB_CONNECTION } from '../../db/db.module';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../../db/schema';
import { sql } from 'drizzle-orm';

@Injectable()
export class DashboardStatsService {
  constructor(
    @Inject(DB_CONNECTION)
    private readonly db: NodePgDatabase<Record<string, never>>,
  ) {}

  async getStats() {
    const [blogsCount, testimonialsCount, inquiriesCount, usersCount, servicesCount, teamCount, faqsCount, jobsCount, applicantsCount, newApplicantsCount, countriesCount] =
      await Promise.all([
        this.db
          .select({ count: sql<number>`count(*)` })
          .from(schema.blogs)
          .then((result) => Number(result[0].count)),
        this.db
          .select({ count: sql<number>`count(*)` })
          .from(schema.testimonials)
          .then((result) => Number(result[0].count)),
        this.db
          .select({ count: sql<number>`count(*)` })
          .from(schema.messages)
          .then((result) => Number(result[0].count)),
        this.db
          .select({ count: sql<number>`count(*)` })
          .from(schema.user)
          .then((result) => Number(result[0].count)),
        this.db
          .select({ count: sql<number>`count(*)` })
          .from(schema.services)
          .then((result) => Number(result[0].count)),
        this.db
          .select({ count: sql<number>`count(*)` })
          .from(schema.teamMembers)
          .then((result) => Number(result[0].count)),
        this.db
          .select({ count: sql<number>`count(*)` })
          .from(schema.faqs)
          .then((result) => Number(result[0].count)),
        this.db
          .select({ count: sql<number>`count(*)` })
          .from(schema.jobs)
          .then((result) => Number(result[0].count)),
        this.db
          .select({ count: sql<number>`count(*)` })
          .from(schema.applicants)
          .then((result) => Number(result[0].count)),
        this.db
          .select({ count: sql<number>`count(*)` })
          .from(schema.applicants)
          .where(sql`${schema.applicants.status} = 'new'`)
          .then((result) => Number(result[0].count)),
        this.db
          .select({ count: sql<number>`count(*)` })
          .from(schema.jobCountries)
          .then((result) => Number(result[0].count)),
      ]);

    return {
      blogs: blogsCount,
      testimonials: testimonialsCount,
      inquiries: inquiriesCount,
      users: usersCount,
      services: servicesCount,
      team: teamCount,
      faqs: faqsCount,
      jobs: jobsCount,
      applicants: applicantsCount,
      newApplicants: newApplicantsCount,
      countries: countriesCount,
    };
  }
}