import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from './schema';
import * as dotenv from 'dotenv';
import * as path from 'path';
import { eq } from 'drizzle-orm';
import { randomUUID } from 'crypto';
import { hashPassword } from 'better-auth/crypto';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

async function seed() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const db = drizzle(pool, { schema });

  try {
    // Seed super admin user in Better Auth user table
    const existingAdmin = await db
      .select()
      .from(schema.user)
      .where(eq(schema.user.email, 'admin@gmail.com'))
      .limit(1);

    if (existingAdmin.length === 0) {
      const userId = randomUUID();
      const passwordHash = await hashPassword('Admin@123');

      await db.insert(schema.user).values({
        id: userId,
        name: 'Super Admin',
        email: 'admin@gmail.com',
        emailVerified: true,
        role: 'super_admin',
      });

      await db.insert(schema.account).values({
        id: randomUUID(),
        accountId: userId,
        providerId: 'credential',
        userId,
        password: passwordHash,
      });

      console.log('Super admin created successfully!');
      console.log('Email: admin@gmail.com');
      console.log('Password: Admin@123');
    } else {
      // Ensure existing admin has super_admin role
      if (existingAdmin[0].role !== 'super_admin') {
        await db
          .update(schema.user)
          .set({ role: 'super_admin' })
          .where(eq(schema.user.email, 'admin@gmail.com'));
        console.log('Updated existing admin to super_admin role.');
      }
      console.log('Super admin already exists, skipping.');
    }

    // Seed company profile
    const existingProfile = await db
      .select()
      .from(schema.companyProfiles)
      .limit(1);

    if (existingProfile.length === 0) {
      const [profile] = await db
        .insert(schema.companyProfiles)
        .values({
          companyName: 'Boiler Plate',
          companyDescription: 'Government-licensed foreign employment agency in Nepal, connecting skilled and semi-skilled Nepali workers with verified employers across the Gulf, Europe and Asia.',
          address: 'Kathmandu, Nepal',
          phoneNumber: '+977-9800000000',
          email: 'info@nepaltech.com',
          logoKey: '',
          footerLogoKey: '',
          faviconKey: '',
          whatsappNumber: '+977-9800000000',
          googleMap: '<iframe>...</iframe>',
          primaryColor: '221.2 83.2% 53.3%',
          secondaryColor: '210 40% 96.1%',
          textForeground: '222.2 84% 4.9%',
          facebookUrl: 'https://facebook.com/mycompany',
          instagramUrl: 'https://instagram.com/mycompany',
          isActive: true,
        })
        .returning();

      await db
        .insert(schema.seoMetas)
        .values({
          metaTitle: 'My Awesome Page Title',
          metaDescription: 'This is a description of my awesome page.',
          canonicalUrl: 'https://example.com/canonical-url',
          metaRobots: 'index, follow',
          ogTitle: 'OG Title',
          ogDescription: 'OG Description',
          ogImageKey: 'media/seo/og-image.jpg',
          companyProfileId: profile.id,
        });

      console.log('Company profile created successfully!');
    } else {
      console.log('Company profile already exists, skipping.');
    }

    console.log('\n--- Seeding Permissions ---');
    const permissionsData = [
      { resource: 'blog', action: 'read', key: 'blog.read', description: 'View blogs' },
      { resource: 'blog', action: 'create', key: 'blog.create', description: 'Create new blogs' },
      { resource: 'blog', action: 'edit', key: 'blog.edit', description: 'Edit existing blogs' },
      { resource: 'blog', action: 'delete', key: 'blog.delete', description: 'Delete blogs' },
      
      { resource: 'service', action: 'read', key: 'service.read', description: 'View services' },
      { resource: 'service', action: 'create', key: 'service.create', description: 'Create new services' },
      { resource: 'service', action: 'edit', key: 'service.edit', description: 'Edit existing services' },
      { resource: 'service', action: 'delete', key: 'service.delete', description: 'Delete services' },
      
      { resource: 'testimonial', action: 'read', key: 'testimonial.read', description: 'View testimonials' },
      { resource: 'testimonial', action: 'create', key: 'testimonial.create', description: 'Create new testimonials' },
      { resource: 'testimonial', action: 'edit', key: 'testimonial.edit', description: 'Edit existing testimonials' },
      { resource: 'testimonial', action: 'delete', key: 'testimonial.delete', description: 'Delete testimonials' },
      
      { resource: 'team', action: 'read', key: 'team.read', description: 'View team members' },
      { resource: 'team', action: 'create', key: 'team.create', description: 'Create new team members' },
      { resource: 'team', action: 'edit', key: 'team.edit', description: 'Edit existing team members' },
      { resource: 'team', action: 'delete', key: 'team.delete', description: 'Delete team members' },
      
      { resource: 'faq', action: 'read', key: 'faq.read', description: 'View FAQs' },
      { resource: 'faq', action: 'create', key: 'faq.create', description: 'Create new FAQs' },
      { resource: 'faq', action: 'edit', key: 'faq.edit', description: 'Edit existing FAQs' },
      { resource: 'faq', action: 'delete', key: 'faq.delete', description: 'Delete FAQs' },
      
      { resource: 'brand', action: 'read', key: 'brand.read', description: 'View affiliated companies' },
      { resource: 'brand', action: 'create', key: 'brand.create', description: 'Create new affiliated companies' },
      { resource: 'brand', action: 'edit', key: 'brand.edit', description: 'Edit existing affiliated companies' },
      { resource: 'brand', action: 'delete', key: 'brand.delete', description: 'Delete affiliated companies' },
      
      { resource: 'user', action: 'read', key: 'user.read', description: 'View users' },
      { resource: 'user', action: 'create', key: 'user.create', description: 'Create new users' },
      { resource: 'user', action: 'edit', key: 'user.edit', description: 'Edit existing users' },
      { resource: 'user', action: 'delete', key: 'user.delete', description: 'Delete users' },
      
      { resource: 'inquiry', action: 'read', key: 'inquiry.read', description: 'View inquiries' },
      { resource: 'inquiry', action: 'delete', key: 'inquiry.delete', description: 'Delete inquiries' },
      
      { resource: 'company_profile', action: 'read', key: 'company_profile.read', description: 'View company profile' },
      { resource: 'company_profile', action: 'edit', key: 'company_profile.edit', description: 'Edit company profile' },
      
      { resource: 'seo', action: 'read', key: 'seo.read', description: 'View SEO settings' },
      { resource: 'seo', action: 'edit', key: 'seo.edit', description: 'Edit SEO settings' },
      
      { resource: 'page_seo', action: 'read', key: 'page_seo.read', description: 'View page SEO' },
      { resource: 'page_seo', action: 'create', key: 'page_seo.create', description: 'Create new page SEO' },
      { resource: 'page_seo', action: 'edit', key: 'page_seo.edit', description: 'Edit existing page SEO' },
      { resource: 'page_seo', action: 'delete', key: 'page_seo.delete', description: 'Delete page SEO' },
      
      { resource: 'redirect', action: 'read', key: 'redirect.read', description: 'View redirects' },
      { resource: 'redirect', action: 'create', key: 'redirect.create', description: 'Create new redirects' },
      { resource: 'redirect', action: 'edit', key: 'redirect.edit', description: 'Edit existing redirects' },
      { resource: 'redirect', action: 'delete', key: 'redirect.delete', description: 'Delete redirects' },
      
      { resource: 'payment_settings', action: 'read', key: 'payment_settings.read', description: 'View payment settings' },
      { resource: 'payment_settings', action: 'edit', key: 'payment_settings.edit', description: 'Edit payment settings' },
      
      { resource: 'domain', action: 'read', key: 'domain.read', description: 'View custom domains' },
      { resource: 'domain', action: 'create', key: 'domain.create', description: 'Create new custom domains' },
      { resource: 'domain', action: 'edit', key: 'domain.edit', description: 'Edit existing custom domains' },
      { resource: 'domain', action: 'delete', key: 'domain.delete', description: 'Delete custom domains' },
      
      { resource: 'permission', action: 'read', key: 'permission.read', description: 'View permissions and roles' },
      { resource: 'permission', action: 'edit', key: 'permission.edit', description: 'Edit role permissions' },
      
      { resource: 'navigation', action: 'read', key: 'navigation.read', description: 'View navigation items' },
      { resource: 'navigation', action: 'edit', key: 'navigation.edit', description: 'Edit navigation items' },
      

      { resource: 'jobcountry', action: 'read', key: 'jobcountry.read', description: 'View job countries' },
      { resource: 'jobcountry', action: 'create', key: 'jobcountry.create', description: 'Create new job countries' },
      { resource: 'jobcountry', action: 'edit', key: 'jobcountry.edit', description: 'Edit existing job countries' },
      { resource: 'jobcountry', action: 'delete', key: 'jobcountry.delete', description: 'Delete job countries' },

      { resource: 'jobcategory', action: 'read', key: 'jobcategory.read', description: 'View job categories' },
      { resource: 'jobcategory', action: 'create', key: 'jobcategory.create', description: 'Create new job categories' },
      { resource: 'jobcategory', action: 'edit', key: 'jobcategory.edit', description: 'Edit existing job categories' },
      { resource: 'jobcategory', action: 'delete', key: 'jobcategory.delete', description: 'Delete job categories' },

      { resource: 'job', action: 'read', key: 'job.read', description: 'View jobs' },
      { resource: 'job', action: 'create', key: 'job.create', description: 'Create new jobs' },
      { resource: 'job', action: 'edit', key: 'job.edit', description: 'Edit existing jobs' },
      { resource: 'job', action: 'delete', key: 'job.delete', description: 'Delete jobs' },

      { resource: 'applicant', action: 'read', key: 'applicant.read', description: 'View applicants' },
      { resource: 'applicant', action: 'create', key: 'applicant.create', description: 'Create new applicants' },
      { resource: 'applicant', action: 'edit', key: 'applicant.edit', description: 'Edit existing applicants' },
      { resource: 'applicant', action: 'delete', key: 'applicant.delete', description: 'Delete applicants' },
      { resource: 'dashboard', action: 'view_stats', key: 'dashboard.view_stats', description: 'View dashboard statistics' },
    ];

    for (const perm of permissionsData) {
      const existing = await db
        .select()
        .from(schema.permissions)
        .where(eq(schema.permissions.key, perm.key))
        .limit(1);
      
      if (existing.length === 0) {
        await db.insert(schema.permissions).values(perm);
        console.log(`✓ Created permission: ${perm.key}`);
      }
    }

    console.log('\n--- Seeding Role Permissions ---');
    
    const allPermissions = await db.select().from(schema.permissions);
    const permissionMap = new Map(allPermissions.map(p => [p.key, p.id]));

    const rolePermissionsData = [
      { role: 'admin', permissions: [
        'blog.read', 'blog.create', 'blog.edit', 'blog.delete',
        'service.read', 'service.create', 'service.edit', 'service.delete',
        'testimonial.read', 'testimonial.create', 'testimonial.edit', 'testimonial.delete',
        'team.read', 'team.create', 'team.edit', 'team.delete',
        'faq.read', 'faq.create', 'faq.edit', 'faq.delete',
        'brand.read', 'brand.create', 'brand.edit', 'brand.delete',
        'user.read', 'user.create',
        'inquiry.read', 'inquiry.delete',
        'company_profile.read', 'company_profile.edit',
        'seo.read', 'seo.edit',
        'page_seo.read', 'page_seo.create', 'page_seo.edit', 'page_seo.delete',
        'redirect.read', 'redirect.create', 'redirect.edit', 'redirect.delete',
        'payment_settings.read',
        'domain.read', 'domain.create', 'domain.edit', 'domain.delete',
        'permission.read', 'permission.edit',
        'navigation.read', 'navigation.edit',
        'jobcountry.read', 'jobcountry.create', 'jobcountry.edit', 'jobcountry.delete',
        'jobcategory.read', 'jobcategory.create', 'jobcategory.edit', 'jobcategory.delete',
        'job.read', 'job.create', 'job.edit', 'job.delete',
        'applicant.read', 'applicant.create', 'applicant.edit', 'applicant.delete',
        'dashboard.view_stats',
      ]},
      { role: 'editor', permissions: [
        'blog.read', 'blog.create', 'blog.edit', 'blog.delete',
        'service.read', 'service.create', 'service.edit', 'service.delete',
        'testimonial.read', 'testimonial.create', 'testimonial.edit', 'testimonial.delete',
        'team.read', 'team.create', 'team.edit', 'team.delete',
        'faq.read', 'faq.create', 'faq.edit', 'faq.delete',
        'brand.read', 'brand.create', 'brand.edit', 'brand.delete',
        'inquiry.read',
        'jobcountry.read', 'jobcountry.create', 'jobcountry.edit', 'jobcountry.delete',
        'jobcategory.read', 'jobcategory.create', 'jobcategory.edit', 'jobcategory.delete',
        'job.read', 'job.create', 'job.edit', 'job.delete',
        'applicant.read', 'applicant.edit',
        'dashboard.view_stats',
      ]},
      { role: 'manager', permissions: [
        'blog.read',
        'service.read',
        'testimonial.read',
        'team.read',
        'faq.read',
        'brand.read',
        'inquiry.read',
        'jobcountry.read',
        'jobcategory.read',
        'job.read',
        'applicant.read',
        'dashboard.view_stats',
      ]},
    ];

    for (const { role, permissions } of rolePermissionsData) {
      await db.delete(schema.rolePermissions).where(eq(schema.rolePermissions.role, role));
      
      for (const permKey of permissions) {
        const permId = permissionMap.get(permKey);
        if (permId) {
          await db.insert(schema.rolePermissions).values({
            role,
            permissionId: permId,
          });
        }
      }
      console.log(`✓ Assigned ${permissions.length} permissions to role: ${role}`);
    }

    console.log('\n--- Seeding Navigation Items ---');
    const existingNavItems = await db.select().from(schema.navigationItems).limit(1);

    if (existingNavItems.length === 0) {
      await db.insert(schema.navigationItems).values([
        { key: 'home', label: 'Home', path: '/', sortOrder: 1, isActive: true },
        { key: 'about', label: 'About', path: '/about', sortOrder: 2, isActive: true },
        { key: 'services', label: 'Services', path: '/services', sortOrder: 3, isActive: true },
        { key: 'blog', label: 'Blog', path: '/blog', sortOrder: 4, isActive: true },
        { key: 'contact', label: 'Contact', path: '/contact', sortOrder: 5, isActive: true },
      ]);
      console.log('✓ Navigation items seeded successfully!');
    } else {
      console.log('Navigation items already exist, skipping.');
    }

    console.log('\n--- Seeding Demo Job Countries ---');
    const jobCountriesData = [
      { name: 'Qatar', code: 'QA', flagEmoji: '🇶🇦', region: 'GULF' as const, sortOrder: 1, isActive: true },
      { name: 'United Arab Emirates', code: 'AE', flagEmoji: '🇦🇪', region: 'GULF' as const, sortOrder: 2, isActive: true },
      { name: 'Saudi Arabia', code: 'SA', flagEmoji: '🇸🇦', region: 'GULF' as const, sortOrder: 3, isActive: true },
      { name: 'Kuwait', code: 'KW', flagEmoji: '🇰🇼', region: 'GULF' as const, sortOrder: 4, isActive: true },
      { name: 'Bahrain', code: 'BH', flagEmoji: '🇧🇭', region: 'GULF' as const, sortOrder: 5, isActive: true },
      { name: 'Oman', code: 'OM', flagEmoji: '🇴🇲', region: 'GULF' as const, sortOrder: 6, isActive: true },
      { name: 'Malaysia', code: 'MY', flagEmoji: '🇲🇾', region: 'ASIA' as const, sortOrder: 7, isActive: true },
      { name: 'Japan', code: 'JP', flagEmoji: '🇯🇵', region: 'ASIA' as const, sortOrder: 8, isActive: true },
      { name: 'Romania', code: 'RO', flagEmoji: '🇷🇴', region: 'EUROPE' as const, sortOrder: 9, isActive: true },
      { name: 'Croatia', code: 'HR', flagEmoji: '🇭🇷', region: 'EUROPE' as const, sortOrder: 10, isActive: true },
      { name: 'Poland', code: 'PL', flagEmoji: '🇵🇱', region: 'EUROPE' as const, sortOrder: 11, isActive: true },
    ];

    const countryIdByName = new Map<string, string>();
    for (const country of jobCountriesData) {
      const existing = await db
        .select()
        .from(schema.jobCountries)
        .where(eq(schema.jobCountries.name, country.name))
        .limit(1);

      if (existing.length === 0) {
        const [created] = await db
          .insert(schema.jobCountries)
          .values(country)
          .returning();
        countryIdByName.set(country.name, created.id);
        console.log(`✓ Created job country: ${country.name}`);
      } else {
        countryIdByName.set(country.name, existing[0].id);
      }
    }

    console.log('\n--- Seeding Demo Job Categories ---');
    const jobCategoriesData = [
      { name: 'Hospitality', icon: 'UtensilsCrossed', sortOrder: 1, isActive: true },
      { name: 'Construction', icon: 'HardHat', sortOrder: 2, isActive: true },
      { name: 'Healthcare', icon: 'HeartPulse', sortOrder: 3, isActive: true },
      { name: 'Security', icon: 'ShieldCheck', sortOrder: 4, isActive: true },
      { name: 'Driving', icon: 'Car', sortOrder: 5, isActive: true },
      { name: 'Manufacturing', icon: 'Factory', sortOrder: 6, isActive: true },
      { name: 'Factory Worker', icon: 'Package', sortOrder: 7, isActive: true },
      { name: 'Domestic Worker', icon: 'Home', sortOrder: 8, isActive: true },
    ];

    const categoryIdByName = new Map<string, string>();
    for (const category of jobCategoriesData) {
      const existing = await db
        .select()
        .from(schema.jobCategories)
        .where(eq(schema.jobCategories.name, category.name))
        .limit(1);

      if (existing.length === 0) {
        const [created] = await db
          .insert(schema.jobCategories)
          .values(category)
          .returning();
        categoryIdByName.set(category.name, created.id);
        console.log(`✓ Created job category: ${category.name}`);
      } else {
        categoryIdByName.set(category.name, existing[0].id);
      }
    }

    console.log('\n--- Seeding Demo Jobs ---');
    const toDateString = (date: Date) => date.toISOString().slice(0, 10);
    const daysFromNow = (days: number) => {
      const date = new Date();
      date.setDate(date.getDate() + days);
      return toDateString(date);
    };

    const jobsData = [
      {
        title: 'Waiter',
        slug: 'waiter-qatar',
        company: 'Doha Grand Hotel',
        countryName: 'Qatar',
        categoryName: 'Hospitality',
        jobType: 'Full-time' as const,
        gender: 'Any' as const,
        salaryAmount: 1200,
        salaryCurrency: 'QAR',
        salaryPeriod: 'month',
        vacancies: 20,
        ltNumber: '349001',
        postedDate: daysFromNow(-2),
        deadline: daysFromNow(32),
        requirements: 'Minimum 1 year of experience in hotel or restaurant service. Basic English communication is required; Arabic or Hindi is a plus. Must be well-groomed and customer-friendly.',
        benefits: ['Food', 'Accommodation', 'Transportation', 'Medical Insurance', 'Overtime'],
        experience: '1+ year in hotel/restaurant service',
        education: 'SEE or above',
        ageMin: 21,
        ageMax: 35,
        featured: true,
        status: 'active' as const,
      },
      {
        title: 'Light Vehicle Driver',
        slug: 'light-vehicle-driver-uae',
        company: 'Dubai Logistics LLC',
        countryName: 'United Arab Emirates',
        categoryName: 'Driving',
        jobType: 'Full-time' as const,
        gender: 'Male' as const,
        salaryAmount: 1800,
        salaryCurrency: 'AED',
        salaryPeriod: 'month',
        vacancies: 15,
        ltNumber: '349002',
        postedDate: daysFromNow(-3),
        deadline: daysFromNow(28),
        requirements: 'Valid Nepali or GCC light vehicle driving licence with at least 2 years of driving experience. Knowledge of UAE roads and delivery routes is preferred.',
        benefits: ['Accommodation', 'Transportation', 'Medical Insurance', 'Overtime'],
        experience: '2+ years of driving experience',
        education: 'Basic literacy',
        ageMin: 23,
        ageMax: 40,
        featured: true,
        status: 'active' as const,
      },
      {
        title: 'Construction Worker',
        slug: 'construction-worker-saudi-arabia',
        company: 'Riyadh Build Contracting Co.',
        countryName: 'Saudi Arabia',
        categoryName: 'Construction',
        jobType: 'Full-time' as const,
        gender: 'Male' as const,
        salaryAmount: 1000,
        salaryCurrency: 'SAR',
        salaryPeriod: 'month',
        vacancies: 50,
        ltNumber: '349003',
        postedDate: daysFromNow(-1),
        deadline: daysFromNow(40),
        requirements: 'Physically fit and able to work outdoors in construction sites. Previous construction experience is preferred but fresh candidates may also apply.',
        benefits: ['Food', 'Accommodation', 'Transportation', 'Medical Insurance', 'Overtime'],
        experience: 'Experience preferred, freshers accepted',
        education: 'Basic literacy',
        ageMin: 20,
        ageMax: 38,
        featured: true,
        status: 'active' as const,
      },
      {
        title: 'Factory Worker',
        slug: 'factory-worker-malaysia',
        company: 'Penang Electronics Sdn. Bhd.',
        countryName: 'Malaysia',
        categoryName: 'Factory Worker',
        jobType: 'Full-time' as const,
        gender: 'Any' as const,
        salaryAmount: 1500,
        salaryCurrency: 'MYR',
        salaryPeriod: 'month',
        vacancies: 40,
        ltNumber: '349004',
        postedDate: daysFromNow(-4),
        deadline: daysFromNow(25),
        requirements: 'Able to stand for long hours and work in shifts in an electronics factory. Good eyesight and basic English understanding required.',
        benefits: ['Accommodation', 'Transportation', 'Medical Insurance', 'Overtime'],
        experience: 'No experience required',
        education: 'SEE or above',
        ageMin: 18,
        ageMax: 35,
        featured: true,
        status: 'active' as const,
      },
      {
        title: 'Security Guard',
        slug: 'security-guard-kuwait',
        company: 'Kuwait Shield Security Services',
        countryName: 'Kuwait',
        categoryName: 'Security',
        jobType: 'Full-time' as const,
        gender: 'Male' as const,
        salaryAmount: 120,
        salaryCurrency: 'KWD',
        salaryPeriod: 'month',
        vacancies: 25,
        ltNumber: '349005',
        postedDate: daysFromNow(-2),
        deadline: daysFromNow(35),
        requirements: 'Minimum height 5 ft 6 in with a well-built physique. Ex-army, ex-police or prior security experience is preferred. Must be alert and disciplined.',
        benefits: ['Food', 'Accommodation', 'Transportation', 'Medical Insurance'],
        experience: 'Security/army/police background preferred',
        education: 'SEE or above',
        ageMin: 22,
        ageMax: 40,
        featured: true,
        status: 'active' as const,
      },
      {
        title: 'Warehouse Helper',
        slug: 'warehouse-helper-uae',
        company: 'Sharjah Industrial Group',
        countryName: 'United Arab Emirates',
        categoryName: 'Manufacturing',
        jobType: 'Full-time' as const,
        gender: 'Male' as const,
        salaryAmount: 1200,
        salaryCurrency: 'AED',
        salaryPeriod: 'month',
        vacancies: 30,
        ltNumber: '349006',
        postedDate: daysFromNow(-5),
        deadline: daysFromNow(30),
        requirements: 'Physically fit for loading, unloading, packing and inventory support work. Able to work in a team and follow supervisor instructions.',
        benefits: ['Accommodation', 'Transportation', 'Medical Insurance', 'Overtime'],
        experience: 'No experience required',
        education: 'Basic literacy',
        ageMin: 20,
        ageMax: 35,
        featured: false,
        status: 'active' as const,
      },
      {
        title: 'Cook / Chef',
        slug: 'cook-chef-qatar',
        company: 'Pearl Catering Services',
        countryName: 'Qatar',
        categoryName: 'Hospitality',
        jobType: 'Full-time' as const,
        gender: 'Any' as const,
        salaryAmount: 1800,
        salaryCurrency: 'QAR',
        salaryPeriod: 'month',
        vacancies: 8,
        ltNumber: '349007',
        postedDate: daysFromNow(-1),
        deadline: daysFromNow(38),
        requirements: 'Minimum 3 years of experience as a cook in hotels, restaurants or catering companies. Knowledge of continental and Asian dishes is preferred.',
        benefits: ['Food', 'Accommodation', 'Transportation', 'Medical Insurance', 'Overtime'],
        experience: '3+ years as a cook/chef',
        education: 'SEE or above, culinary training preferred',
        ageMin: 24,
        ageMax: 40,
        featured: true,
        status: 'active' as const,
      },
      {
        title: 'Cleaner',
        slug: 'cleaner-saudi-arabia',
        company: 'Jeddah Facility Care Co.',
        countryName: 'Saudi Arabia',
        categoryName: 'Domestic Worker',
        jobType: 'Full-time' as const,
        gender: 'Any' as const,
        salaryAmount: 900,
        salaryCurrency: 'SAR',
        salaryPeriod: 'month',
        vacancies: 35,
        ltNumber: '349008',
        postedDate: daysFromNow(-6),
        deadline: daysFromNow(27),
        requirements: 'Responsible for cleaning and housekeeping duties in commercial facilities. Must be physically fit, honest and hardworking. Experience is a plus but not required.',
        benefits: ['Food', 'Accommodation', 'Transportation', 'Medical Insurance'],
        experience: 'No experience required',
        education: 'Basic literacy',
        ageMin: 20,
        ageMax: 38,
        featured: false,
        status: 'active' as const,
      },
      {
        title: 'Caregiver',
        slug: 'caregiver-japan',
        company: 'Osaka Care Home',
        countryName: 'Japan',
        categoryName: 'Healthcare',
        jobType: 'Full-time' as const,
        gender: 'Female' as const,
        salaryAmount: 160000,
        salaryCurrency: 'JPY',
        salaryPeriod: 'month',
        vacancies: 10,
        ltNumber: '349009',
        postedDate: daysFromNow(-3),
        deadline: daysFromNow(42),
        requirements: 'Basic Japanese language (JLPT N4 or equivalent) is required; training support is provided. Must be patient, caring and willing to work in elderly care facilities.',
        benefits: ['Accommodation', 'Medical Insurance', 'Transportation'],
        experience: 'Caregiving experience or training preferred',
        education: '+2 or above',
        ageMin: 20,
        ageMax: 35,
        featured: false,
        status: 'active' as const,
      },
      {
        title: 'Production Worker',
        slug: 'production-worker-romania',
        company: 'Cluj Manufacturing SRL',
        countryName: 'Romania',
        categoryName: 'Manufacturing',
        jobType: 'Contract' as const,
        gender: 'Any' as const,
        salaryAmount: 2500,
        salaryCurrency: 'RON',
        salaryPeriod: 'month',
        vacancies: 20,
        ltNumber: '349010',
        postedDate: daysFromNow(-2),
        deadline: daysFromNow(45),
        requirements: 'Able to work on production lines and operate basic machinery under supervision. Willing to work in shifts. Basic English communication is required.',
        benefits: ['Food', 'Accommodation', 'Transportation', 'Medical Insurance', 'Overtime'],
        experience: 'Factory experience preferred',
        education: 'SEE or above',
        ageMin: 20,
        ageMax: 40,
        featured: false,
        status: 'active' as const,
      },
    ];

    const jobIdBySlug = new Map<string, string>();
    for (const job of jobsData) {
      const existing = await db
        .select()
        .from(schema.jobs)
        .where(eq(schema.jobs.slug, job.slug))
        .limit(1);

      if (existing.length === 0) {
        const { countryName, categoryName, ...jobValues } = job;
        const [created] = await db
          .insert(schema.jobs)
          .values({
            ...jobValues,
            countryId: countryIdByName.get(countryName)!,
            categoryId: categoryIdByName.get(categoryName) ?? null,
          })
          .returning();
        jobIdBySlug.set(job.slug, created.id);
        console.log(`✓ Created job: ${job.title} (${countryName})`);
      } else {
        jobIdBySlug.set(job.slug, existing[0].id);
      }
    }

    console.log('\n--- Seeding Demo Services ---');
    const existingServices = await db.select().from(schema.services).limit(1);

    if (existingServices.length === 0) {
      await db.insert(schema.services).values([
        {
          name: 'Overseas Recruitment',
          slug: 'overseas-recruitment',
          shortDescription: 'Verified overseas job demands from licensed employers in the Gulf, Europe and Asia.',
          description: 'We connect Nepali workers with genuine, government-approved overseas employment opportunities. Every demand is verified against the Department of Foreign Employment (DoFE) approval before we start recruiting, so candidates only apply for real, legal jobs with transparent salary and benefits.',
          features: ['DoFE-approved demands only', 'Transparent salary & benefits', 'Country-wise job matching', 'Employer verification'],
          isActive: true,
          sortOrder: 1,
        },
        {
          name: 'Training & Orientation',
          slug: 'training-orientation',
          shortDescription: 'Pre-departure orientation and skill training so workers leave Nepal fully prepared.',
          description: 'Before departure, every worker completes the government-mandated pre-departure orientation covering destination country laws, culture, workplace safety and financial literacy. We also arrange trade skill testing and language support for selected destinations such as Japan.',
          features: ['Government-mandated orientation', 'Trade skill testing', 'Language & culture briefing', 'Safety and rights awareness'],
          isActive: true,
          sortOrder: 2,
        },
        {
          name: 'Travel Management',
          slug: 'travel-management',
          shortDescription: 'Complete documentation, medical, visa stamping and flight arrangement support.',
          description: 'From passport and documentation checks to medical examination, visa stamping, labour permit and flight booking, our team manages the full deployment process step by step and keeps candidates and their families informed at every stage until safe departure.',
          features: ['Documentation & verification', 'Medical coordination', 'Visa & labour permit processing', 'Flight arrangement'],
          isActive: true,
          sortOrder: 3,
        },
      ]);
      console.log('✓ Demo services seeded successfully!');
    } else {
      console.log('Services already exist, skipping.');
    }

    console.log('\n--- Seeding Demo Testimonials ---');
    const existingTestimonials = await db.select().from(schema.testimonials).limit(1);

    if (existingTestimonials.length === 0) {
      await db.insert(schema.testimonials).values([
        {
          name: 'Ramesh Tamang',
          message: 'I got my factory job in Malaysia through this agency. The salary and benefits were exactly as promised in the demand, and the team guided me through every step from medical to my flight.',
          designation: 'Factory Worker, Malaysia',
          sortOrder: 1,
        },
        {
          name: 'Bikash Gurung',
          message: 'The process was fully transparent. I knew the total cost before I paid anything, and I received my visa and ticket on time. I am now working as a waiter in a hotel in Doha.',
          designation: 'Waiter, Qatar',
          sortOrder: 2,
        },
        {
          name: 'Sunita Rai',
          message: 'As a woman going abroad for the first time, I was nervous. The counselors explained everything clearly, helped with my Japanese language training, and I am now happily working in a care home in Osaka.',
          designation: 'Caregiver, Japan',
          sortOrder: 3,
        },
        {
          name: 'Khalid Al Mansoori',
          message: 'We have recruited hospitality staff from Nepal through this agency for two years. Candidates arrive well-screened, documented and ready to work. A reliable recruitment partner.',
          designation: 'HR Manager, Doha Grand Hotel',
          sortOrder: 4,
        },
      ]);
      console.log('✓ Demo testimonials seeded successfully!');
    } else {
      console.log('Testimonials already exist, skipping.');
    }

    console.log('\n--- Seeding Demo FAQs ---');
    const existingFaqs = await db.select().from(schema.faqs).limit(1);

    if (existingFaqs.length === 0) {
      await db.insert(schema.faqs).values([
        {
          question: 'What documents do I need to apply for a foreign job?',
          answer: 'You need a valid passport, citizenship certificate, recent passport-size photos and your academic certificates (for skilled jobs). Our documentation team will verify your documents and guide you if anything is missing.',
          sortOrder: 1,
          isActive: true,
        },
        {
          question: 'How long does the whole process take?',
          answer: 'In most cases the process takes 4 to 10 weeks after selection, depending on the destination country. This includes documentation, medical examination, visa stamping, labour permit and flight arrangement. We keep you updated at every step.',
          sortOrder: 2,
          isActive: true,
        },
        {
          question: 'How much does it cost? Are the charges transparent?',
          answer: 'We only charge the government-approved service charge set by the Department of Foreign Employment (DoFE) for each country, and every payment is made against an official receipt. The full cost breakdown is explained and given to you in writing before you pay.',
          sortOrder: 3,
          isActive: true,
        },
        {
          question: 'What happens in the medical examination?',
          answer: 'A medical check-up at a government-approved medical center is mandatory for foreign employment. It covers general health, blood tests, chest X-ray and fitness for the destination country. If any issue is found, we guide you on the next steps before proceeding further.',
          sortOrder: 4,
          isActive: true,
        },
        {
          question: 'What are the age limits for foreign employment?',
          answer: 'Most destinations accept workers between 18 and 40 years of age, though the exact limit depends on the country and job type. Each job listing on our website shows the specific age range for that demand.',
          sortOrder: 5,
          isActive: true,
        },
        {
          question: 'I do not have a passport yet. Can I still apply?',
          answer: 'Yes, you can apply and start your documentation with us. We will guide you through the passport application process at your District Administration Office, and your job processing will continue once your passport is ready.',
          sortOrder: 6,
          isActive: true,
        },
      ]);
      console.log('✓ Demo FAQs seeded successfully!');
    } else {
      console.log('FAQs already exist, skipping.');
    }

    console.log('\n--- Seeding Demo Team Members ---');
    const existingTeam = await db.select().from(schema.teamMembers).limit(1);

    if (existingTeam.length === 0) {
      await db.insert(schema.teamMembers).values([
        {
          name: 'Prakash Shrestha',
          slug: 'prakash-shrestha',
          designation: 'Managing Director',
          message: 'Committed to ethical, transparent recruitment that protects every Nepali worker we send abroad.',
          sortOrder: 1,
        },
        {
          name: 'Nirmala Adhikari',
          slug: 'nirmala-adhikari',
          designation: 'Operations Manager',
          message: 'Oversees employer relations and deployment operations across all destination countries.',
          sortOrder: 2,
        },
        {
          name: 'Deepak Karki',
          slug: 'deepak-karki',
          designation: 'Documentation Officer',
          message: 'Makes sure every document, permit and visa file is complete and correct before submission.',
          sortOrder: 3,
        },
        {
          name: 'Sabina Thapa',
          slug: 'sabina-thapa',
          designation: 'Counselor',
          message: 'Guides candidates and their families through job selection, costs and pre-departure preparation.',
          sortOrder: 4,
        },
      ]);
      console.log('✓ Demo team members seeded successfully!');
    } else {
      console.log('Team members already exist, skipping.');
    }

    console.log('\n--- Seeding Demo Brands ---');
    const existingBrands = await db.select().from(schema.brands).limit(1);

    if (existingBrands.length === 0) {
      await db.insert(schema.brands).values([
        { name: 'Doha Grand Hotel', sortOrder: 1, isActive: true },
        { name: 'Riyadh Build Contracting', sortOrder: 2, isActive: true },
        { name: 'Dubai Logistics LLC', sortOrder: 3, isActive: true },
        { name: 'Penang Electronics', sortOrder: 4, isActive: true },
        { name: 'Kuwait Shield Security', sortOrder: 5, isActive: true },
        { name: 'Sharjah Industrial Group', sortOrder: 6, isActive: true },
      ]);
      console.log('✓ Demo brands seeded successfully!');
    } else {
      console.log('Brands already exist, skipping.');
    }

    console.log('\n--- Seeding Demo Applicants ---');
    const existingApplicants = await db.select().from(schema.applicants).limit(1);

    if (existingApplicants.length === 0) {
      await db.insert(schema.applicants).values([
        {
          jobId: jobIdBySlug.get('waiter-qatar') ?? null,
          fullName: 'Hari Bahadur Thapa',
          phone: '+977-9851000001',
          email: 'hari.thapa.demo@example.com',
          dateOfBirth: '1998-05-14',
          gender: 'Male',
          maritalStatus: 'Single',
          province: 'Bagmati',
          district: 'Kathmandu',
          currentAddress: 'Kapan, Kathmandu',
          educationLevel: '+2 / Intermediate',
          message: 'I have 2 years of experience as a waiter in a restaurant in Pokhara and I am ready to join immediately.',
          status: 'new' as const,
        },
        {
          jobId: jobIdBySlug.get('factory-worker-malaysia') ?? null,
          fullName: 'Mina Kumari Chaudhary',
          phone: '+977-9851000002',
          email: 'mina.chaudhary.demo@example.com',
          dateOfBirth: '2001-09-02',
          gender: 'Female',
          maritalStatus: 'Single',
          province: 'Lumbini',
          district: 'Rupandehi',
          currentAddress: 'Butwal, Rupandehi',
          educationLevel: 'SEE',
          message: 'I am interested in the Malaysia factory job. My passport is ready and I can attend the interview any day.',
          status: 'shortlisted' as const,
        },
      ]);
      console.log('✓ Demo applicants seeded successfully!');
    } else {
      console.log('Applicants already exist, skipping.');
    }

    console.log('\n✅ All permissions seeded successfully!');
  } catch (error) {
    console.error('Seed failed:', error);
    throw error;
  } finally {
    await pool.end();
  }
}

seed();
