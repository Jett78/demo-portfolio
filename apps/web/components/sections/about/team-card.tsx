import { MessageCircle, Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { TeamMember } from "@/types/team";

interface TeamCardProps {
  member: TeamMember;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export default function TeamCard({ member }: TeamCardProps) {
  return (
    <Link
      href={`/about/team/${member.slug}`}
      className="group relative block aspect-[3/4] overflow-hidden rounded-2xl shadow-xs ring-1 ring-gray-950/5 transition-all duration-300 hover:shadow-xs hover:ring-primarymain/20"
    >
      {member.avatar ? (
        <Image
          src={member.avatar}
          alt={member.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-primarymain/10">
          <span className="text-6xl font-bold text-primarymain">
            {getInitials(member.name)}
          </span>
        </div>
      )}

      {/* Bottom overlay */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 pt-20">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold leading-snug text-white">
              {member.name}
            </h3>
            {member.designation && (
              <p className="mt-0.5 text-sm text-white/80">
                {member.designation}
              </p>
            )}
            {member.joinedDate && (
              <div className="mt-2 flex items-center gap-1.5 text-xs text-white/70">
                <Calendar className="size-3.5" />
                <span>
                  Joined{" "}
                  {new Date(member.joinedDate).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            )}
          </div>
          {member.whatsappUrl && (
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-green-500 text-white shadow-xs">
              <MessageCircle className="size-4" />
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
