import { Linkedin } from "lucide-react";
import { team } from "@/constants";

function TeamCard({ member }: { member: (typeof team)[number] }) {
  return (
    <div className="mem">
      <div className="av">
        <img src={member.image} alt={member.name} loading="lazy" />
        {member.url && (
          <a
            className="li"
            href={member.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on LinkedIn`}
          >
            <Linkedin size={22} />
          </a>
        )}
      </div>
      <h4>{member.name}</h4>
      <p>{member.position}</p>
    </div>
  );
}
export function TeamSection() {
  return (
    <section className="team center" id="team">
      <div className="wrap">
        <h2>The people behind Eldora.</h2>
      </div>
      <div className="team-row loop">
        <div className="lt">
          {[...team, ...team].map((member, i) => (
            <TeamCard key={`${member.name}-${i}`} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
