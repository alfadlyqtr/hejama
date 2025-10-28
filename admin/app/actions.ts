'use server';

import { sql } from '@vercel/postgres';

export async function submitContactForm({
  name,
  phone,
  message,
}: {
  name: string;
  phone: string;
  message: string;
}) {
  if (!name || !phone || !message) {
    throw new Error('All fields are required');
  }
  await sql`
    INSERT INTO contact_forms (name, phone, message, received_at)
    VALUES (${name}, ${phone}, ${message}, NOW())
  `;
  return { success: true } as const;
}

export async function submitTestimonial({
  name,
  rating,
  text,
}: {
  name: string;
  rating: number;
  text: string;
}) {
  if (!name || !text || typeof rating !== 'number') {
    throw new Error('Invalid payload');
  }
  await sql`
    INSERT INTO testimonials (name, rating, text, is_approved, submitted_at)
    VALUES (${name}, ${rating}, ${text}, false, NOW())
  `;
  return { success: true } as const;
}
