import { ClientForm } from "@/components/admin/ClientForm";

export default function NewClientPage() {
  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Add client</h1>
      <ClientForm submitLabel="Create client" />
    </div>
  );
}
