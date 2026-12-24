import { z } from 'zod';
import { BookingSchema, CreateBookingResponseSchema, BookingListItemSchema, BookingDatesSchema } from './schemas';


export type BookingDates = z.infer<typeof BookingDatesSchema>;

export type Booking = z.infer<typeof BookingSchema>;

export type CreateBookingResponse = z.infer<typeof CreateBookingResponseSchema>;

export type BookingListItem = z.infer<typeof BookingListItemSchema>;