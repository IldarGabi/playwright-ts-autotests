import { number, z } from 'zod';

export const BookingDatesSchema = z.object({
    checkin: z.iso.date(),
    checkout: z.iso.date(),
});

export const BookingSchema = z.object({
    firstname: z.string(),
    lastname: z.string(),
    totalprice: z.number().int().nonnegative(),
    depositpaid: z.boolean(),
    bookingdates: BookingDatesSchema,
    additionalneeds: z.string().optional(),
});

export const CreateBookingResponseSchema = z.object({
    bookingid: z.number().int().positive(),
    booking: BookingSchema,
});

export const BookingListSchema = z.array(z.object({ bookingid: number().int().positive() }));