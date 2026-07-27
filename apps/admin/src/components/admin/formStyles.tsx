/**
 * Compatibility shim.
 *
 * The form styles now live in `@/components/ui/Field` alongside the rest of the
 * admin UI kit. This module is kept so any import path that still points here
 * resolves to the same components rather than breaking — but new code should
 * import from `@/components/ui/Field` directly.
 *
 * `INPUT_CLASS` here maps to the sized variant, because every existing caller
 * used it on a real input where the 36px min-height is wanted.
 */
export { Field, Select, FieldSet, FormActions } from "@/components/ui/Field";
export { INPUT_SIZED as INPUT_CLASS } from "@/components/ui/Field";
