import { z } from 'zod';
import { BookingSchema, CreateBookingResponseSchema, BookingListSchema, BookingDatesSchema } from './schemas';


export type BookingDates = z.infer<typeof BookingDatesSchema>;

export type Booking = z.infer<typeof BookingSchema>;

export type CreateBookingResponse = z.infer<typeof CreateBookingResponseSchema>;

export type BookingListItem = z.infer<typeof BookingListSchema>;