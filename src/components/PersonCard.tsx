import Image from "next/image";
import Link from "next/link";
import type { Person } from "@/lib/data/people";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function PersonCard({ person }: { person: Person }) {
  return (
    <Link
      href={`/people/${person.slug}`}
      className="group flex flex-col rounded-sm border border-line bg-white p-6 transition-colors hover:border-navy-950"
    >
      {person.photoUrl ? (
        <Image
          src={person.photoUrl}
          alt={person.name}
          width={64}
          height={64}
          className="h-16 w-16 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-navy-950 font-serif text-lg text-white">
          {initials(person.name)}
        </div>
      )}
      <h3 className="mt-5 font-serif text-lg text-navy-950">{person.name}</h3>
      <p className="mt-1 text-sm text-ink/60">{person.title}</p>
      <span className="mt-4 text-sm font-semibold text-navy-950 opacity-0 transition-opacity group-hover:opacity-100">
        View profile →
      </span>
    </Link>
  );
}
