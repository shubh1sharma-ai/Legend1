import { PageHeader } from "@/components/admin/PageHeader";
import { TestimonialForm } from "@/components/admin/TestimonialForm";

export default function NewTestimonialPage() {
  return (
    <>
      <PageHeader
        title="Add testimonial"
        description="Add a client quote for the public Testimonials page."
        backHref="/testimonials"
        backLabel="Back to Testimonials"
      />
      <TestimonialForm submitLabel="Create testimonial" />
    </>
  );
}
