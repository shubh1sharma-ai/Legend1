import { TestimonialForm } from "@/components/admin/TestimonialForm";

export default function NewTestimonialPage() {
  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Add testimonial</h1>
      <TestimonialForm submitLabel="Create testimonial" />
    </div>
  );
}
