'use client';

import { TrashIcon } from '@heroicons/react/24/outline';

// Submit button for the delete form. Asks for confirmation first,
// because deleting an invoice cannot be undone.
export default function ConfirmDeleteButton() {
  return (
    <button
      type="submit"
      className="rounded-md border p-2 hover:bg-gray-100"
      onClick={(event) => {
        if (!window.confirm('Delete this invoice? This cannot be undone.')) {
          event.preventDefault();
        }
      }}
    >
      <span className="sr-only">Delete</span>
      <TrashIcon className="w-5" />
    </button>
  );
}
