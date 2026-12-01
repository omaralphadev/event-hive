import { AppError } from "../../error/appError";
import { eventCreateType, TUpdateEvent } from "../../types/event.types";
import {
  createEventInDB,
  deleteEventByIdToDB,
  getAllEventFromDBWithOptionalSearch,
  getBookingsFromDB,
  getEventByIdFromDB,
  updateEventByIdToDB,
} from "./event.repository";

export const createEvent = async (payload: eventCreateType) => {
  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,
    available_seats,
    price,
    organizer_id,
  } = payload;

  const result = await createEventInDB(
    title,
    description,
    category,
    date,
    location,
    total_seats,
    available_seats,
    price,
    organizer_id,
  );
  const { organizer_role: _, ...withoutRole } = result;
  return withoutRole;
};

export const getAllEvent = async (search?: string) => {
  try {
    const result = await getAllEventFromDBWithOptionalSearch(search);
    return result;
  } catch (error) {
    throw new AppError("Failed at controller", 500);
  }
};

export const getEventById = async (id: number) => {
  try {
    const result = await getEventByIdFromDB(id);

    if (!result) {
      throw new AppError("event not found", 404);
    }

    return result;
  } catch (error) {
    throw error;
  }
};

export const updateEventById = async (
  eventId: number,
  userId: number,
  reqBody: TUpdateEvent,
) => {
  const gettingRequestedEvent = await getEventByIdFromDB(eventId);
  if (!gettingRequestedEvent) {
    throw new AppError("event not found", 404);
  }
  if (gettingRequestedEvent && gettingRequestedEvent.organizer_id != userId) {
    throw new AppError("not the owner", 403);
  }

  if ("total_seats" in reqBody && reqBody.total_seats) {
    const requestedBookings = await getBookingsFromDB(eventId);
    const totalTickets: number = requestedBookings.reduce(
      (total, item) => total + item.tickets_booked,
      0,
    );

    if (reqBody.total_seats! < totalTickets) {
      throw new AppError("total_seats below tickets sold", 401);
    }

    const newAvailableSeats = reqBody.total_seats - totalTickets;

    const updatePayload = { ...reqBody, available_seats: newAvailableSeats };
    const result = await updateEventByIdToDB(eventId, updatePayload);
    const { organizer_role, ...refinedResult } = result;
    return refinedResult;
  }

  const result = await updateEventByIdToDB(eventId, reqBody);
  const { organizer_role, ...refinedResult } = result;
  return refinedResult;
};


export const deleteEventById = async (
  eventId: number,
  userId: number
) => {
  const gettingRequestedEvent = await getEventByIdFromDB(eventId);
  if (!gettingRequestedEvent) {
    throw new AppError("event not found", 404);
  }
  if (gettingRequestedEvent && gettingRequestedEvent.organizer_id != userId) {
    throw new AppError("not the owner", 403);
  }


  const result = await deleteEventByIdToDB(eventId);
  if(result) console.log("service passed");
  return result;
};