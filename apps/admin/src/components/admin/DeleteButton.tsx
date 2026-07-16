"use client";

export function DeleteButton({
  confirmText,
  children = "Delete",
}: {
  confirmText: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      onClick={(event) => {
        if (!window.confirm(confirmText)) {
          event.preventDefault();
        }
      }}
      className="font-semibold text-red-600 hover:text-red-700"
    >
      {children}
    </button>
  );
}
