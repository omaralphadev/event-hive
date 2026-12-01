import { pool } from "../../config/db";
import { TEventResponse, TUpdateEvent } from "../../types/event.types";
import { getEventByIdHelper } from "./event.helper";

export const createEventInDB = async (
  title: string,
  description: string,
  category: string,
  date: string,
  location: string,
  total_seats: number,
  available_seats: number,
  price: number,
  organizer_id: number,
) => {
  const result = await pool.query(
    `
            INSERT INTO events(title, description, category, date, location, total_seats, available_seats, price, organizer_id )
            VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *
        `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      organizer_id,
    ],
  );

  return result.rows[0];
};

export const getAllEventFromDBWithOptionalSearch = async (query?: string) => {
  const result = await pool.query(
    `
        SELECT * FROM events
        WHERE $1::text IS NULL 
        OR title ILIKE $1::text
        OR description ILIKE $1::text
        ORDER BY id DESC
    `,
    [query ? `%${query}%` : null],
  );
  return result.rows;
};

export const getEventByIdFromDB = async (
  id: number,
): Promise<TEventResponse | undefined> => {
  const result = await pool.query(
    `
            SELECT 
            events.id,
            events.title,
            events.description,
            events.category,
            events.date,
            events.location,
            events.total_seats,
            events.available_seats,
            events.price,
            events.organizer_id,
            events.created_at,
            events.updated_at,

            json_build_object(
                'id', users.id,
                'name', users.name,
                'email', users.email
            ) AS organizer

        FROM events
        LEFT JOIN users
            ON events.organizer_id = users.id
        WHERE events.id = $1
        `,
    [id],
  );

  if (result.rowCount === 0) {
    return undefined;
  }
  const structuredOutput = getEventByIdHelper(result.rows[0]);
  return structuredOutput as TEventResponse;
};

export const getBookingsFromDB = async (id: number) => {
    const result = await pool.query(`
        SELECT * FROM bookings
        WHERE event_id = $1
        AND status = 'confirmed'
    `, [id]);

    return result.rows;
}

// export const updateEventByIdToDB = async (id:number ,data: TUpdateEvent) => {

//     const fields = Object.entries(data).filter(
//         ([_, value]) => value !== undefined
//     );

//     if (fields.length === 0) {
//         throw new Error("No fields provided for update");
//     }

//     const setClause = fields
//         .map(([key], index) => `${key} = $${index + 1}`)
//         .join(", ");

//     const values = fields.map(([_, value]) => value);

//     values.push(id);


//      const result = await pool.query(
//         `UPDATE events
//          SET ${setClause}
//          WHERE id = $${values.length}
//          RETURNING *`,
//         values
//     );

//     return result.rows[0];
// }


export const updateEventByIdToDB = async (id: number, data: TUpdateEvent) => {
    const {title, description, category, date, location, total_seats, price, available_seats} = data;

    const result = await pool.query(`
        UPDATE events 
        SET
        title = COALESCE($1, title),
        description = COALESCE($2, description),
        category= COALESCE($3, category),
        date= COALESCE($4, date),
        location= COALESCE($5, location),
        total_seats= COALESCE($6, total_seats),
        price= COALESCE($7, price),
        available_seats=COALESCE($8, available_seats),
        updated_at = NOW()
        WHERE id = $9 RETURNING *
    `,[title ?? null, description ?? null, category ?? null, date ?? null, location ?? null, total_seats ?? null, price ?? null, available_seats ?? null, id]);

    return result.rows[0];
}


export const deleteEventByIdToDB = async (id: number) => {
    const result = await pool.query(`
        DELETE FROM events WHERE id=$1
    `,[id]);
    return result.rows[0];
}