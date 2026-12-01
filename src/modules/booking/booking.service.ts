import { AppError } from "../../error/appError";
import { BookingRequest } from "../../types/booking.types";
import { getEventByIdFromDB } from "../event/event.repository";
import {
  bookingEventsToDB,
  cancelBookingByIdInDB,
  getBookedEventFromDB,
  getBookingByIdFromDB,
} from "./booking.repository";

export const bookEvent = async (reqBody: BookingRequest, userId: number) => {
  const { event_id, tickets_booked } = reqBody;

  const gettingRequestedEvent = await getEventByIdFromDB(event_id);

  if (!gettingRequestedEvent) {
    throw new AppError("event not found", 404);
  }
  if (gettingRequestedEvent.organizer_id === userId) {
    throw new AppError("organizers cannot book their own events", 403);
  }
  if (new Date(gettingRequestedEvent.date).getTime() < Date.now()) {
    throw new AppError("event date already passed", 400);
  }
  if (gettingRequestedEvent.available_seats < tickets_booked) {
    throw new AppError("Sold Out / Insufficient seat", 400);
  }

  const totalPrice: number =
    Number(gettingRequestedEvent.price) * tickets_booked;
  //   const newAvailableSeats: number =
  //     Number(gettingRequestedEvent.available_seats) - tickets_booked;
  const result = await bookingEventsToDB(
    event_id,
    userId,
    tickets_booked,
    Number(totalPrice.toFixed(2)),
  );
  const { attendee_role, ...refinedResult } = result;
  return refinedResult;
};

export const getBookedEvent = async (userId: number) => {
  const result = await getBookedEventFromDB(userId);
  return result;
};

const getBookingById = async (id: number) => {
  const result = await getBookingByIdFromDB(id);
  return result;
};


export const cancelBookingById = async (bookingId: number, userId:number) => {
  const gettingRequestedBooking = await getBookingById(bookingId);
  if (!gettingRequestedBooking) {
    throw new AppError("event not found", 404);
  }

  if (
    gettingRequestedBooking &&
    gettingRequestedBooking.attendee_id != userId
  ) {
    throw new AppError("not the owner", 403);
  }

  if(gettingRequestedBooking.status != 'confirmed'){
    throw new AppError("booking already cancelled", 409);
  }

  if (new Date(gettingRequestedBooking.date).getTime() < Date.now()) {
    throw new AppError("a booking cannot be cancelled after the event has started", 400);
  }

  const bookedSeats = gettingRequestedBooking.tickets_booked;
  const eventId = gettingRequestedBooking.event_id;
  
  const result = await cancelBookingByIdInDB(bookingId, eventId, bookedSeats); 

  return result;

};
