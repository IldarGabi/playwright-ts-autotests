import { z } from 'zod';

export const BookingDatesSchema = z.object({
    checkin: z.iso.date(),
    checkout: z.iso.date(),
});

export const BookingSchema = z.object({
    firstname: z.string(),
    lastname: z.string(),
    totalprice: z.number().nonnegative(),
    depositpaid: z.boolean(),
    bookingdates: BookingDatesSchema,
    additionalneeds: z.string().optional(),
});

export const CreateBookingResponseSchema = z.object({
    bookingid: z.number().int().positive(),
    booking: BookingSchema,
});

export const BookingListItemSchema = z.object({
    bookingid: z.number().int().positive(),
});

export const BookingListSchema = z.array(BookingListItemSchema);