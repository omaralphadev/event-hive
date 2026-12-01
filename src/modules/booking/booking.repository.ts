import { pool } from "../../config/db";
import { AppError } from "../../error/appError";
import { TBookingResponse } from "../../types/booking.types";
import { bookingResponseHelper } from "./booking.helper";

// export const bookingEventsToDB = async (eventId:number, userId: number, totalTicketsBooked:number, totalPrice:number, newAvailableSeats:number) => {
//     const status: string = "confirmed";

//      const result = await pool.query(
//     `
//     INSERT INTO bookings(event_id, attendee_id, tickets_booked, total_price, status)
//     VALUES($1, $2, $3, $4, $5)
//     RETURNING *;
//     `,
//     [eventId, userId, totalTicketsBooked, totalPrice, status],
//   );

//   await pool.query(
//     `
//     UPDATE events
//     SET available_seats = $1
//     WHERE id = $2;
//     `,
//     [newAvailableSeats, eventId],
//   );

//     return result.rows[0];
// }

export const bookingEventsToDB = async (
  eventId: number,
  userId: number,
  totalTicketsBooked: number,
  totalPrice: number,
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const updateEvent = await client.query(
      `      
            UPDATE events
            SET available_seats = available_seats - $1
            WHERE id = $2 AND available_seats >= $1
            RETURNING id; 
        `,
      [totalTicketsBooked, eventId],
    );

    if (updateEvent.rowCount === 0) {
      throw new AppError("Sold out / Insufficient seats", 400);
    }

    const result = await client.query(
      `
                  INSERT INTO bookings(event_id, attendee_id, tickets_booked, total_price, status)
      VALUES($1, $2, $3, $4, $5)
      RETURNING *;
    
        `,
      [eventId, userId, totalTicketsBooked, totalPrice, "confirmed"],
    );

    await client.query("COMMIT");

    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const getBookedEventFromDB = async (
  id: number,
): Promise<TBookingResponse[]> => {
  const result = await pool.query(
    `
SELECT 
    bookings.id,
    bookings.tickets_booked,
    bookings.total_price,
    bookings.status,
    bookings.created_at,

    json_build_object(
        'id', events.id,
        'title', events.title,
        'date', events.date,
        'location', events.location
    ) AS event

FROM bookings
INNER JOIN events
    ON events.id = bookings.event_id
WHERE bookings.attendee_id = $1;
        `,
    [id],
  );

  if (result.rowCount === 0) {
    return [];
  }
  const output: TBookingResponse[] = [];

  if (result.rows) {
    result.rows.map((obj) => output.push(bookingResponseHelper(obj)));
  }

  return output;
};

export const getBookingByIdFromDB = async (id: number) => {
  const result = await pool.query(
    `
        SELECT * from bookings
        WHERE id= $1;    
    `,
    [id],
  );
  return result.rows[0];
};

export const cancelBookingByIdInDB = async (
  id: number,
  eventId: number,
  bookedSeats: number,
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const updateEvent = await client.query(
      `      
            UPDATE events
            SET available_seats = available_seats + $1
            WHERE id = $2
            RETURNING id; 
        `,
      [bookedSeats, eventId],
    );

    if (updateEvent.rowCount === 0) {
      throw new AppError("event not updated", 400);
    }

    const result = await client.query(
      `
    UPDATE bookings
    SET status = $1
    WHERE id = $2
    RETURNING *;
    
        `,
      ["cancelled", id],
    );

    await client.query("COMMIT");

    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
