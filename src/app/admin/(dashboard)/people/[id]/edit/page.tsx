import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { PersonForm } from "@/components/admin/PersonForm";
import { updatePerson } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditPersonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const person = await prisma.person.findUnique({ where: { id } });
  if (!person) notFound();

  const updateWithId = updatePerson.bind(null, person.id);

  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Edit {person.name}</h1>
      <PersonForm
        action={updateWithId}
        submitLabel="Save changes"
        initialValues={{
          slug: person.slug,
          name: person.name,
          title: person.title,
          group: person.group,
          bio: person.bio,
          credentials: person.credentials,
          photoUrl: person.photoUrl,
          displayOrder: person.displayOrder,
        }}
      />
    </div>
  );
}
