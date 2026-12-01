import { TBookingResponse } from '../../types/booking.types';

export const bookingResponseHelper = (body : TBookingResponse) => {
    const result : TBookingResponse = {
        id: body.id,
        event: body.event,
        tickets_booked: body.tickets_booked,
        total_price: body.total_price,
        status: body.status,
        created_at: body.created_at
    }

    return result;
}