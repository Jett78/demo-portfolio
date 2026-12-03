import { getTeamMembers } from "@/actions/team-action";
import TeamCard from "./team-card";

export default async function TeamSection() {
  const teamMembers = await getTeamMembers();

  if (teamMembers.length === 0) return null;

  return (
    <section className="py-24 sm:py-32 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primarymain/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primarymain ring-1 ring-inset ring-primarymain/20">
            Our Team
          </span>
          <h2 className="mt-8 text-4xl font-extrabold text-textforeground sm:text-5xl">
            Meet the people behind
            <span className="block text-primarymain">our success.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-600 max-w-2xl mx-auto">
            A dedicated team of counsellors, documentation experts and
            coordinators committed to safe, successful placements.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-3 xl:grid-cols-4">
          {teamMembers.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
