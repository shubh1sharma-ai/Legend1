import { PersonForm } from "@/components/admin/PersonForm";

export default function NewPersonPage() {
  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Add person</h1>
      <PersonForm submitLabel="Create profile" />
    </div>
  );
}
