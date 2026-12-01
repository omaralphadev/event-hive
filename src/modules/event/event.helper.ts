import { EventOutpuAsId, TEventResponse } from '../../types/event.types';

export const getEventByIdHelper = (body: EventOutpuAsId): TEventResponse => {
    const result: TEventResponse = {
    id: body.id,
    title: body.title,
    description: body.description,
    category: body.category,
    date: body.date,
    location: body.location,
    total_seats: body.total_seats,
    available_seats: body.available_seats,
    price: body.price,
    organizer_id: body.organizer_id,
    organizer : {
        id: body.organizer.id,
        name: body.organizer.name,
        email: body.organizer.email
    },
    created_at: body.created_at,
    updated_at: body.updated_at
    }

    return result;
}